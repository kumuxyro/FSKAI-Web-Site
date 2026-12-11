import crypto from 'crypto';
import { Request, Response } from 'express';
import { dataStore } from '../store/jsonStore.js';
import { isMongoConnected } from '../config/mongodb.js';
import {
  AdmissionApplication,
  ADMISSION_STATUSES,
  KARATE_EXPERIENCE_LEVELS,
  AdmissionStatus,
  KarateExperienceLevel,
} from '../models/AdmissionApplication.js';
import { recordActivityLog } from '../utils/activityLogger.js';
import { dispatchAdmissionNotifications } from '../utils/notificationService.js';

const COLLECTION = 'admissions.json';

// In-memory rate limiter & duplicate submission guard (per IP + submission fingerprint)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 8;
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

const ipRequestLog = new Map<string, number[]>();
const recentSubmissionFingerprints = new Map<string, number>();

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSeconds?: number } {
  const now = Date.now();
  const timestamps = (ipRequestLog.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = timestamps[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000));
    ipRequestLog.set(ip, timestamps);
    return { allowed: false, retryAfterSeconds };
  }
  timestamps.push(now);
  ipRequestLog.set(ip, timestamps);
  return { allowed: true };
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15 && /^[+\d\s\-().]+$/.test(phone);
}

function isValidDateOfBirth(dob: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) return false;
  const parsed = new Date(`${dob}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return false;
  const now = new Date();
  const minDate = new Date('1920-01-01T00:00:00Z');
  return parsed >= minDate && parsed <= now;
}

function generateApplicationId(): string {
  const year = new Date().getFullYear();
  const randomCode = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `FSKAI-${year}-${randomCode}`;
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * PUBLIC ENDPOINT (Write-only): Submit a new Admission Application
 * Never returns other records or private internal data.
 */
export const submitAdmissionApplication = async (req: Request, res: Response) => {
  try {
    // 1. Honeypot anti-spam check (hidden field must remain empty)
    if (typeof req.body?.website === 'string' && req.body.website.trim().length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Unable to process this submission. Please try again.',
      });
    }

    // 2. Per-IP Rate Limiting
    const clientIp = getClientIp(req);
    const rateCheck = checkRateLimit(clientIp);
    if (!rateCheck.allowed) {
      return res.status(429).json({
        success: false,
        error: `Too many applications submitted from this network. Please wait ${rateCheck.retryAfterSeconds} seconds and try again.`,
      });
    }

    // 3. Extract & Sanitize all 13 fields
    const studentFullName = sanitizeText(req.body?.studentFullName, 140);
    const dateOfBirth = sanitizeText(req.body?.dateOfBirth, 30);
    const gender = sanitizeText(req.body?.gender, 40);
    const parentGuardianName = sanitizeText(req.body?.parentGuardianName, 140);
    const contactNumber = sanitizeText(req.body?.contactNumber, 30);
    const whatsappNumber = sanitizeText(req.body?.whatsappNumber, 30);
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    const residentialAddress = sanitizeText(req.body?.residentialAddress, 500);
    const city = sanitizeText(req.body?.city, 100);
    const karateExperienceRaw = sanitizeText(req.body?.karateExperience, 40);
    const interestedProgram = sanitizeText(req.body?.interestedProgram, 160);
    const preferredLocation = sanitizeText(req.body?.preferredLocation, 200);
    const additionalInfo = sanitizeText(req.body?.additionalInfo, 1500);

    // 4. Strict Validation
    const errors: Record<string, string> = {};
    if (studentFullName.length < 2) {
      errors.studentFullName = 'Student full name is required (minimum 2 characters).';
    }
    if (!isValidDateOfBirth(dateOfBirth)) {
      errors.dateOfBirth = 'Please provide a valid date of birth.';
    }
    if (!['Male', 'Female', 'Other', 'Prefer not to say'].includes(gender)) {
      errors.gender = 'Please select a valid gender option.';
    }
    if (!isValidPhone(contactNumber)) {
      errors.contactNumber = 'Please enter a valid contact phone number (7–15 digits).';
    }
    if (!isValidPhone(whatsappNumber)) {
      errors.whatsappNumber = 'Please enter a valid WhatsApp number (7–15 digits).';
    }
    if (!isValidEmail(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (residentialAddress.length < 5) {
      errors.residentialAddress = 'Full residential address is required.';
    }
    if (city.length < 2) {
      errors.city = 'City is required.';
    }
    if (!KARATE_EXPERIENCE_LEVELS.includes(karateExperienceRaw as KarateExperienceLevel)) {
      errors.karateExperience = 'Please select Beginner, Intermediate, or Advanced.';
    }
    if (interestedProgram.length < 2) {
      errors.interestedProgram = 'Please select an interested training program.';
    }
    if (preferredLocation.length < 2) {
      errors.preferredLocation = 'Please select a preferred training location.';
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        error: Object.values(errors)[0],
        fieldErrors: errors,
      });
    }

    // 5. Duplicate submission prevention (same student + email + phone + program within 10 minutes)
    const now = Date.now();
    const fingerprint = crypto
      .createHash('sha256')
      .update(`${studentFullName.toLowerCase()}|${email}|${contactNumber.replace(/\D/g, '')}|${interestedProgram.toLowerCase()}`)
      .digest('hex');

    for (const [key, ts] of recentSubmissionFingerprints.entries()) {
      if (now - ts > DUPLICATE_WINDOW_MS) {
        recentSubmissionFingerprints.delete(key);
      }
    }

    if (recentSubmissionFingerprints.has(fingerprint)) {
      return res.status(409).json({
        success: false,
        error: 'A matching admission application was just submitted. Please wait before submitting again.',
      });
    }

    if (isMongoConnected()) {
      const recentCutoff = new Date(now - DUPLICATE_WINDOW_MS);
      const existingRecent = await AdmissionApplication.findOne({
        email,
        contactNumber,
        interestedProgram,
        submittedAt: { $gte: recentCutoff },
      }).lean();
      if (existingRecent) {
        return res.status(409).json({
          success: false,
          error: 'This admission application has already been received.',
        });
      }
    }

    // 6. Generate guaranteed unique Application ID & persist record with status NEW
    let applicationId = generateApplicationId();
    if (isMongoConnected()) {
      for (let attempt = 0; attempt < 5; attempt++) {
        const collision = await AdmissionApplication.exists({ applicationId });
        if (!collision) break;
        applicationId = generateApplicationId();
      }
    }

    const submittedAt = new Date().toISOString();

    // Server strictly controls applicationId, status ('NEW'), adminNotes (''), and submittedAt
    const savedRecord = await dataStore.create<any>(COLLECTION, {
      applicationId,
      studentFullName,
      dateOfBirth,
      gender,
      parentGuardianName,
      contactNumber,
      whatsappNumber,
      email,
      residentialAddress,
      city,
      karateExperience: karateExperienceRaw as KarateExperienceLevel,
      interestedProgram,
      preferredLocation,
      additionalInfo,
      status: 'NEW' as AdmissionStatus,
      adminNotes: '',
      notificationStatus: {
        emailSent: false,
        whatsappSent: false,
        note: '',
      },
      submittedAt,
    });

    recentSubmissionFingerprints.set(fingerprint, now);

    // 7. Optional notification dispatch (disabled by default until real provider credentials are configured;
    //    any delivery issue never blocks or discards the saved admission application)
    const notification = await dispatchAdmissionNotifications({
      applicationId: savedRecord.applicationId,
      studentFullName,
      email,
      whatsappNumber,
      interestedProgram,
      preferredLocation,
      submittedAt,
    });

    if (notification.emailSent || notification.whatsappSent) {
      await dataStore
        .update(COLLECTION, savedRecord.id, { notificationStatus: notification })
        .catch(() => {});
    }

    return res.status(201).json({
      success: true,
      message: 'YOUR APPLICATION HAS BEEN SUCCESSFULLY SUBMITTED!',
      applicationId: savedRecord.applicationId,
      submittedAt: savedRecord.submittedAt || submittedAt,
      status: 'NEW',
      notification: {
        emailSent: notification.emailSent,
        whatsappSent: notification.whatsappSent,
      },
    });
  } catch (error: any) {
    console.error('[Admission Submission Error]:', error?.message || error);
    return res.status(500).json({
      success: false,
      error: 'Unable to submit your application right now. Please try again shortly.',
    });
  }
};

/**
 * PROTECTED ADMIN ENDPOINT: List all Admission Applications with search, status filter, pagination
 */
export const getAdmissions = async (req: Request, res: Response) => {
  try {
    const rawSearch = typeof req.query.search === 'string' ? req.query.search.trim().slice(0, 120) : '';
    const rawStatus = typeof req.query.status === 'string' ? req.query.status.trim().toUpperCase() : 'ALL';
    const page = Math.max(1, parseInt(String(req.query.page || '1'), 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(String(req.query.limit || '10'), 10) || 10));

    const validStatus =
      rawStatus !== 'ALL' && ADMISSION_STATUSES.includes(rawStatus as AdmissionStatus)
        ? rawStatus
        : undefined;

    if (isMongoConnected()) {
      const query: Record<string, any> = {};
      if (validStatus) {
        query.status = validStatus;
      }
      if (rawSearch) {
        const escaped = escapeRegex(rawSearch);
        query.$or = [
          { studentFullName: { $regex: escaped, $options: 'i' } },
          { contactNumber: { $regex: escaped, $options: 'i' } },
          { whatsappNumber: { $regex: escaped, $options: 'i' } },
          { applicationId: { $regex: escaped, $options: 'i' } },
          { email: { $regex: escaped, $options: 'i' } },
          { city: { $regex: escaped, $options: 'i' } },
        ];
      }

      const total = await AdmissionApplication.countDocuments(query);
      const docs = await AdmissionApplication.find(query)
        .sort({ submittedAt: -1, createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit);

      const data = docs.map((doc: any) => {
        const json = doc.toJSON();
        json.id = json.id || doc._id.toString();
        return json;
      });

      return res.status(200).json({
        success: true,
        data,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
      });
    }

    // Fallback JSON store
    const allResult = await dataStore.find<any>(COLLECTION, {
      status: validStatus || 'all',
      search: rawSearch,
      page,
      limit,
      sortBy: 'submittedAt',
      sortOrder: 'desc',
    });

    return res.status(200).json({
      success: true,
      ...allResult,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error?.message || 'Failed to fetch admission applications.',
    });
  }
};

/**
 * PROTECTED ADMIN ENDPOINT: Admission Applications Dashboard Statistics
 */
export const getAdmissionStats = async (_req: Request, res: Response) => {
  try {
    const [total, newCount, underReview, contacted, approved, rejected] = await Promise.all([
      dataStore.count(COLLECTION),
      dataStore.count(COLLECTION, 'NEW'),
      dataStore.count(COLLECTION, 'UNDER REVIEW'),
      dataStore.count(COLLECTION, 'CONTACTED'),
      dataStore.count(COLLECTION, 'APPROVED'),
      dataStore.count(COLLECTION, 'REJECTED'),
    ]);

    return res.status(200).json({
      success: true,
      stats: {
        total,
        new: newCount,
        underReview,
        contacted,
        approved,
        rejected,
      },
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error?.message || 'Failed to calculate admission statistics.',
    });
  }
};

/**
 * PROTECTED ADMIN ENDPOINT: Single Admission Application Detail
 */
export const getAdmissionById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const record = await dataStore.findById<any>(COLLECTION, id);
    if (!record) {
      return res.status(404).json({
        success: false,
        error: 'Admission application not found.',
      });
    }
    return res.status(200).json({
      success: true,
      data: record,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error?.message || 'Failed to fetch admission application.',
    });
  }
};

/**
 * PROTECTED ADMIN ENDPOINT: Update Admission Status and/or Private Administrative Notes
 */
export const updateAdmission = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const oldRecord = await dataStore.findById<any>(COLLECTION, id);
    if (!oldRecord) {
      return res.status(404).json({
        success: false,
        error: 'Admission application not found.',
      });
    }

    const updatePayload: Record<string, any> = {};

    if (req.body?.status !== undefined) {
      const normalizedStatus = String(req.body.status).trim().toUpperCase();
      if (!ADMISSION_STATUSES.includes(normalizedStatus as AdmissionStatus)) {
        return res.status(400).json({
          success: false,
          error: `Invalid status. Allowed values: ${ADMISSION_STATUSES.join(', ')}.`,
        });
      }
      updatePayload.status = normalizedStatus;
    }

    if (req.body?.adminNotes !== undefined) {
      updatePayload.adminNotes = sanitizeText(req.body.adminNotes, 3000);
    }

    if (Object.keys(updatePayload).length === 0) {
      return res.status(400).json({
        success: false,
        error: 'No valid update fields provided.',
      });
    }

    const updated = await dataStore.update<any>(COLLECTION, id, updatePayload);
    if (!updated) {
      return res.status(404).json({
        success: false,
        error: 'Admission application not found.',
      });
    }

    let actionType = 'Update Admission Application';
    if (updatePayload.status === 'APPROVED') actionType = 'Approve Admission';
    else if (updatePayload.status === 'REJECTED') actionType = 'Reject Admission';

    await recordActivityLog({
      actionType,
      module: 'Admission Applications',
      description: `${actionType} ${updated.applicationId || id} for "${updated.studentFullName}" (Status: ${updated.status})`,
      affectedRecordId: updated.applicationId || id,
      oldValue: { status: oldRecord.status, adminNotes: oldRecord.adminNotes },
      newValue: { status: updated.status, adminNotes: updated.adminNotes },
      req,
    });

    return res.status(200).json({
      success: true,
      message: 'Admission application updated successfully.',
      data: updated,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error?.message || 'Failed to update admission application.',
    });
  }
};

/**
 * PROTECTED ADMIN ENDPOINT: Delete Admission Application (Super Admin only)
 */
export const deleteAdmission = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const oldRecord = await dataStore.findById<any>(COLLECTION, id);
    if (!oldRecord) {
      return res.status(404).json({
        success: false,
        error: 'Admission application not found.',
      });
    }

    const deleted = await dataStore.delete(COLLECTION, id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: 'Admission application not found.',
      });
    }

    await recordActivityLog({
      actionType: 'Delete Admission Application',
      module: 'Admission Applications',
      description: `Deleted admission application ${oldRecord.applicationId || id} for "${oldRecord.studentFullName}"`,
      affectedRecordId: oldRecord.applicationId || id,
      oldValue: {
        applicationId: oldRecord.applicationId,
        studentFullName: oldRecord.studentFullName,
        status: oldRecord.status,
      },
      req,
    });

    return res.status(200).json({
      success: true,
      message: 'Admission application deleted successfully.',
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error?.message || 'Failed to delete admission application.',
    });
  }
};
