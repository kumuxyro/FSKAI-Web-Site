import crypto from 'crypto';
import { Request, Response } from 'express';
import { dataStore } from '../store/jsonStore.js';
import { isMongoConnected, getMongoStatus } from '../config/mongodb.js';
import {
  AdmissionApplication,
  ADMISSION_STATUSES,
  AdmissionStatus,
  AdmissionStatusHistoryEntry,
} from '../models/AdmissionApplication.js';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { recordActivityLog } from '../utils/activityLogger.js';
import { dispatchAdmissionNotifications } from '../utils/notificationService.js';
import { admissionsRealtimeBus } from '../services/admissionsRealtimeBus.js';

const COLLECTION = 'admissions.json';

// In-memory rate limiter & duplicate submission guard (per IP + submission fingerprint)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 12;
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000; // 2 minutes accidental double-submit guard

const ipRequestLog = new Map<string, number[]>();
const recentSubmissionFingerprints = new Map<string, number>();

export interface AdmissionStatsCounts {
  total: number;
  new: number;
  underReview: number;
  onHold: number;
  approved: number;
  rejected: number;
  contacted: number;
}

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

function parseTzOffsetMinutes(raw: unknown): number {
  if (raw === undefined || raw === null || raw === '') return 0;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed < -840 || parsed > 840) return 0;
  return Math.trunc(parsed);
}

function parseIsoDateBoundary(raw: unknown, endOfDay: boolean, tzOffsetMinutes = 0): Date | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return null;
  const suffix = endOfDay ? 'T23:59:59.999Z' : 'T00:00:00.000Z';
  const baseUtc = new Date(`${trimmed}${suffix}`);
  if (Number.isNaN(baseUtc.getTime())) return null;
  // JS Date.getTimezoneOffset() returns (UTC - local) in minutes, so adding it converts local midnight to UTC
  return new Date(baseUtc.getTime() + tzOffsetMinutes * 60 * 1000);
}

function generateApplicationId(): string {
  const year = new Date().getFullYear();
  const randomCode = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `FSKAI-${year}-${randomCode}`;
}

/**
 * Canonical status normalizer used identically for stats, filters, and displayed records.
 * Guarantees every genuine record (including legacy/lowercase/underscore/unknown statuses)
 * maps deterministically to one of the 6 official statuses so:
 *   Total === New + Under Review + On Hold + Approved + Rejected + Contacted
 */
export function normalizeAdmissionStatus(raw: unknown): AdmissionStatus {
  if (typeof raw !== 'string') return 'NEW';
  const cleaned = raw
    .trim()
    .toUpperCase()
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ');

  if (!cleaned || cleaned === 'NEW' || cleaned === 'PENDING' || cleaned === 'SUBMITTED' || cleaned === 'OPEN') {
    return 'NEW';
  }
  if (
    cleaned === 'UNDER REVIEW' ||
    cleaned === 'UNDERREVIEW' ||
    cleaned === 'REVIEW' ||
    cleaned === 'REVIEWING' ||
    cleaned === 'IN REVIEW'
  ) {
    return 'UNDER REVIEW';
  }
  if (
    cleaned === 'ON HOLD' ||
    cleaned === 'ONHOLD' ||
    cleaned === 'HOLD' ||
    cleaned === 'PAUSED' ||
    cleaned === 'WAITLISTED' ||
    cleaned === 'WAITLIST'
  ) {
    return 'ON HOLD';
  }
  if (
    cleaned === 'APPROVED' ||
    cleaned === 'ACCEPTED' ||
    cleaned === 'ACTIVE' ||
    cleaned === 'ENROLLED'
  ) {
    return 'APPROVED';
  }
  if (
    cleaned === 'REJECTED' ||
    cleaned === 'DECLINED' ||
    cleaned === 'DENIED' ||
    cleaned === 'CANCELLED' ||
    cleaned === 'CANCELED'
  ) {
    return 'REJECTED';
  }
  if (
    cleaned === 'CONTACTED' ||
    cleaned === 'CALLED' ||
    cleaned === 'FOLLOWED UP' ||
    cleaned === 'FOLLOW UP'
  ) {
    return 'CONTACTED';
  }

  // Handle any unknown legacy status explicitly so total never disagrees with status breakdown
  return 'UNDER REVIEW';
}

function resolveTimestampIso(value: unknown, fallbackValue?: unknown, objectId?: any): string {
  const tryParse = (candidate: unknown): string | null => {
    if (!candidate) return null;
    if (candidate instanceof Date) {
      return Number.isNaN(candidate.getTime()) ? null : candidate.toISOString();
    }
    if (typeof candidate === 'string' || typeof candidate === 'number') {
      const d = new Date(candidate);
      return Number.isNaN(d.getTime()) ? null : d.toISOString();
    }
    return null;
  };

  const primary = tryParse(value);
  if (primary) return primary;

  const secondary = tryParse(fallbackValue);
  if (secondary) return secondary;

  if (objectId && typeof objectId.getTimestamp === 'function') {
    try {
      const ts = objectId.getTimestamp();
      if (ts instanceof Date && !Number.isNaN(ts.getTime())) {
        return ts.toISOString();
      }
    } catch {
      // Ignore ObjectId timestamp extraction errors
    }
  }

  return new Date().toISOString();
}

function normalizeStatusHistory(
  record: any,
  canonicalStatus: AdmissionStatus,
  submittedAtIso: string
): AdmissionStatusHistoryEntry[] {
  if (Array.isArray(record?.statusHistory) && record.statusHistory.length > 0) {
    return record.statusHistory.map((entry: any) => ({
      status: normalizeAdmissionStatus(entry?.status),
      changedAt: resolveTimestampIso(entry?.changedAt, submittedAtIso),
      changedBy: typeof entry?.changedBy === 'string' && entry.changedBy.trim() ? entry.changedBy.trim() : 'System',
      changedByEmail: typeof entry?.changedByEmail === 'string' ? entry.changedByEmail : '',
      note: typeof entry?.note === 'string' ? entry.note : '',
    }));
  }
  return [
    {
      status: canonicalStatus,
      changedAt: submittedAtIso,
      changedBy: 'Applicant Submission',
      changedByEmail: '',
      note: 'Application received',
    },
  ];
}

export function normalizeApplicationRecord(raw: any): Record<string, any> {
  if (!raw) return raw;
  const plain = typeof raw.toJSON === 'function' ? raw.toJSON() : { ...raw };
  const id = plain.id ? String(plain.id) : raw._id ? String(raw._id) : '';
  const submittedAt = resolveTimestampIso(plain.submittedAt, plain.createdAt, raw._id);
  const createdAt = resolveTimestampIso(plain.createdAt, submittedAt, raw._id);
  const updatedAt = resolveTimestampIso(plain.updatedAt, createdAt, raw._id);

  const rawStoredStatus = typeof plain.status === 'string' ? plain.status.trim() : '';
  const canonicalStatus = normalizeAdmissionStatus(rawStoredStatus);

  const studentFullName =
    (typeof plain.studentFullName === 'string' && plain.studentFullName.trim()) ||
    (typeof plain.fullName === 'string' && plain.fullName.trim()) ||
    (typeof plain.name === 'string' && plain.name.trim()) ||
    'Unnamed Applicant';

  const applicationId =
    (typeof plain.applicationId === 'string' && plain.applicationId.trim()) ||
    (id ? `FSKAI-REC-${id.slice(-6).toUpperCase()}` : 'FSKAI-LEGACY');

  const normalized: Record<string, any> = {
    id,
    applicationId,
    studentFullName,
    dateOfBirth: typeof plain.dateOfBirth === 'string' ? plain.dateOfBirth : '',
    gender: typeof plain.gender === 'string' ? plain.gender : '',
    parentGuardianName: typeof plain.parentGuardianName === 'string' ? plain.parentGuardianName : '',
    contactNumber:
      (typeof plain.contactNumber === 'string' && plain.contactNumber.trim()) ||
      (typeof plain.phone === 'string' && plain.phone.trim()) ||
      '',
    whatsappNumber: typeof plain.whatsappNumber === 'string' ? plain.whatsappNumber : '',
    email: typeof plain.email === 'string' ? plain.email : '',
    residentialAddress: typeof plain.residentialAddress === 'string' ? plain.residentialAddress : '',
    city: typeof plain.city === 'string' ? plain.city : '',
    karateExperience: typeof plain.karateExperience === 'string' ? plain.karateExperience : '',
    interestedProgram:
      (typeof plain.interestedProgram === 'string' && plain.interestedProgram.trim()) ||
      (typeof plain.program === 'string' && plain.program.trim()) ||
      '',
    preferredLocation:
      (typeof plain.preferredLocation === 'string' && plain.preferredLocation.trim()) ||
      (typeof plain.preferredBranch === 'string' && plain.preferredBranch.trim()) ||
      '',
    preferredSlot: typeof plain.preferredSlot === 'string' ? plain.preferredSlot : '',
    additionalInfo:
      (typeof plain.additionalInfo === 'string' && plain.additionalInfo) ||
      (typeof plain.notes === 'string' && plain.notes) ||
      '',
    status: canonicalStatus,
    statusHistory: normalizeStatusHistory(plain, canonicalStatus, submittedAt),
    adminNotes: typeof plain.adminNotes === 'string' ? plain.adminNotes : '',
    notificationStatus: plain.notificationStatus || {
      emailSent: false,
      whatsappSent: false,
      note: '',
    },
    submittedAt,
    createdAt,
    updatedAt,
  };

  if (rawStoredStatus && rawStoredStatus.toUpperCase() !== canonicalStatus) {
    normalized.legacyStatus = rawStoredStatus;
  }

  return normalized;
}

export function computeAdmissionStatsFromRecords(records: Record<string, any>[]): AdmissionStatsCounts {
  const stats: AdmissionStatsCounts = {
    total: 0,
    new: 0,
    underReview: 0,
    onHold: 0,
    approved: 0,
    rejected: 0,
    contacted: 0,
  };

  for (const record of records) {
    const status = normalizeAdmissionStatus(record?.status);
    stats.total += 1;
    switch (status) {
      case 'NEW':
        stats.new += 1;
        break;
      case 'UNDER REVIEW':
        stats.underReview += 1;
        break;
      case 'ON HOLD':
        stats.onHold += 1;
        break;
      case 'APPROVED':
        stats.approved += 1;
        break;
      case 'REJECTED':
        stats.rejected += 1;
        break;
      case 'CONTACTED':
        stats.contacted += 1;
        break;
    }
  }

  return stats;
}

function getSortableTimestamp(record: Record<string, any>): number {
  const ts = new Date(record?.submittedAt || record?.createdAt || 0).getTime();
  return Number.isNaN(ts) ? 0 : ts;
}

function sortAdmissions(
  records: Record<string, any>[],
  sortDir: 1 | -1
): Record<string, any>[] {
  return [...records].sort((a, b) => {
    const diff = getSortableTimestamp(a) - getSortableTimestamp(b);
    if (diff !== 0) return diff * sortDir;
    const idA = String(a.id || '');
    const idB = String(b.id || '');
    return idA.localeCompare(idB) * sortDir;
  });
}

/**
 * Single source of truth loader: fetches every genuine admission application from the
 * exact same MongoDB collection (AdmissionApplication -> admissionapplications) or local fallback store.
 */
async function loadAllNormalizedAdmissions(): Promise<Record<string, any>[]> {
  if (isMongoConnected()) {
    const docs = await AdmissionApplication.find({}).lean();
    return docs.map((doc: any) => normalizeApplicationRecord(doc));
  }

  const allRaw = await dataStore.find<any>(COLLECTION, {
    status: 'all',
    page: 1,
    limit: 10000,
    sortBy: 'submittedAt',
    sortOrder: 'desc',
  });
  return (allRaw.data || []).map((rec: any) => normalizeApplicationRecord(rec));
}

export async function getAdmissionStatsSummary(recentLimit = 6): Promise<{
  stats: AdmissionStatsCounts;
  recentAdmissions: Record<string, any>[];
}> {
  const allRecords = await loadAllNormalizedAdmissions();
  const sortedNewest = sortAdmissions(allRecords, -1);
  return {
    stats: computeAdmissionStatsFromRecords(allRecords),
    recentAdmissions: sortedNewest.slice(0, Math.max(0, recentLimit)),
  };
}

function matchesSearchQuery(record: Record<string, any>, rawSearch: string): boolean {
  const q = rawSearch.toLowerCase();
  const digitsQuery = rawSearch.replace(/\D/g, '');

  const searchableStrings = [
    record.studentFullName,
    record.applicationId,
    record.email,
    record.contactNumber,
    record.whatsappNumber,
    record.city,
    record.interestedProgram,
    record.preferredLocation,
    record.preferredSlot,
    record.parentGuardianName,
  ];

  for (const field of searchableStrings) {
    if (typeof field === 'string' && field.toLowerCase().includes(q)) {
      return true;
    }
  }

  // Also match phone/WhatsApp numbers regardless of spaces, dashes, or country code formatting
  if (digitsQuery.length >= 3) {
    const contactDigits = String(record.contactNumber || '').replace(/\D/g, '');
    const whatsappDigits = String(record.whatsappNumber || '').replace(/\D/g, '');
    if (contactDigits.includes(digitsQuery) || whatsappDigits.includes(digitsQuery)) {
      return true;
    }
  }

  return false;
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

    // 3. Extract & Sanitize fields
    const studentFullName = sanitizeText(req.body?.studentFullName, 140);
    const dateOfBirth = sanitizeText(req.body?.dateOfBirth, 30);
    const gender = sanitizeText(req.body?.gender, 40);
    const parentGuardianName = sanitizeText(req.body?.parentGuardianName, 140);
    const contactNumber = sanitizeText(req.body?.contactNumber, 30);
    const whatsappNumber = sanitizeText(req.body?.whatsappNumber, 30);
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    const residentialAddress = sanitizeText(req.body?.residentialAddress, 500);
    const city = sanitizeText(req.body?.city, 100);
    const karateExperience = sanitizeText(req.body?.karateExperience, 120);
    const interestedProgram = sanitizeText(req.body?.interestedProgram, 160);
    const preferredLocation = sanitizeText(req.body?.preferredLocation, 200);
    const preferredSlot = sanitizeText(req.body?.preferredSlot, 120);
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
    if (whatsappNumber && !isValidPhone(whatsappNumber)) {
      errors.whatsappNumber = 'Please enter a valid WhatsApp number (7–15 digits).';
    }
    if (!isValidEmail(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (residentialAddress.length < 5) {
      errors.residentialAddress = 'Full residential address is required.';
    }
    if (city && city.length < 2) {
      errors.city = 'Please enter a valid city name.';
    }
    if (karateExperience.length < 2) {
      errors.karateExperience = 'Please select your karate experience level.';
    }
    if (interestedProgram.length < 2) {
      errors.interestedProgram = 'Please select an interested training program.';
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        error: Object.values(errors)[0],
        fieldErrors: errors,
      });
    }

    // 5. Duplicate submission prevention (same student + email + phone + program within 2 minutes)
    const now = Date.now();
    const fingerprint = crypto
      .createHash('sha256')
      .update(
        `${studentFullName.toLowerCase()}|${email}|${contactNumber.replace(/\D/g, '')}|${interestedProgram.toLowerCase()}`
      )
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
    const initialHistory: AdmissionStatusHistoryEntry[] = [
      {
        status: 'NEW',
        changedAt: submittedAt,
        changedBy: 'Applicant Submission',
        changedByEmail: '',
        note: 'Application submitted via online FSKAI admission portal',
      },
    ];

    // Server strictly controls applicationId, status ('NEW'), statusHistory, adminNotes (''), and submittedAt
    const rawSaved = await dataStore.create<any>(COLLECTION, {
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
      karateExperience,
      interestedProgram,
      preferredLocation,
      preferredSlot,
      additionalInfo,
      status: 'NEW' as AdmissionStatus,
      statusHistory: initialHistory,
      adminNotes: '',
      notificationStatus: {
        emailSent: false,
        whatsappSent: false,
        note: '',
      },
      submittedAt,
    });

    const savedRecord = normalizeApplicationRecord(rawSaved);
    recentSubmissionFingerprints.set(fingerprint, now);

    // Broadcast real-time event immediately to connected authenticated Admin Panel clients
    admissionsRealtimeBus.broadcast('admission:created', {
      id: savedRecord.id,
      applicationId: savedRecord.applicationId,
      status: savedRecord.status,
      application: savedRecord,
    });

    // 7. Optional notification dispatch (disabled by default until real provider credentials are configured)
    const notification = await dispatchAdmissionNotifications({
      applicationId: savedRecord.applicationId,
      studentFullName,
      email,
      whatsappNumber: whatsappNumber || contactNumber,
      interestedProgram,
      preferredLocation: preferredLocation || preferredSlot || 'FSKAI Dojo',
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
      status: savedRecord.status || 'NEW',
      application: {
        applicationId: savedRecord.applicationId,
        studentFullName: savedRecord.studentFullName,
        dateOfBirth: savedRecord.dateOfBirth,
        gender: savedRecord.gender,
        parentGuardianName: savedRecord.parentGuardianName,
        contactNumber: savedRecord.contactNumber,
        whatsappNumber: savedRecord.whatsappNumber,
        email: savedRecord.email,
        residentialAddress: savedRecord.residentialAddress,
        city: savedRecord.city,
        karateExperience: savedRecord.karateExperience,
        interestedProgram: savedRecord.interestedProgram,
        preferredLocation: savedRecord.preferredLocation,
        preferredSlot: savedRecord.preferredSlot,
        additionalInfo: savedRecord.additionalInfo,
        status: savedRecord.status || 'NEW',
        submittedAt: savedRecord.submittedAt || submittedAt,
      },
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
 * PROTECTED ADMIN SSE ENDPOINT: Real-time Admission Application Stream
 * Authenticated via Authorization: Bearer <JWT> header through requireAdminAuth middleware.
 * On serverless deployments (Vercel), emits a clean mode signal so clients synchronize
 * safely without holding open serverless function invocations.
 */
export const streamAdminAdmissions = (req: AuthenticatedRequest, res: Response) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('X-Accel-Buffering', 'no');

  if (process.env.VERCEL) {
    res.write(
      `event: mode\ndata: ${JSON.stringify({
        event: 'mode',
        mode: 'serverless',
        pollIntervalMs: 8000,
        timestamp: new Date().toISOString(),
      })}\n\n`
    );
    return res.end();
  }

  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  const cleanup = admissionsRealtimeBus.addClient(res);
  req.on('close', () => {
    cleanup();
  });
};

/**
 * PROTECTED ADMIN ENDPOINT: List all Admission Applications with search, status, date filter,
 * sort, pagination, AND atomic statistics calculated from the exact same collection snapshot.
 */
export const getAdmissions = async (req: Request, res: Response) => {
  try {
    const rawSearch = typeof req.query.search === 'string' ? req.query.search.trim().slice(0, 120) : '';
    const rawStatusParam = typeof req.query.status === 'string' ? req.query.status.trim() : '';
    const upperStatusParam = rawStatusParam.toUpperCase();
    const rawSort = typeof req.query.sort === 'string' ? req.query.sort.trim().toLowerCase() : 'newest';
    const sortDir: 1 | -1 = rawSort === 'oldest' ? 1 : -1;
    const tzOffsetMinutes = parseTzOffsetMinutes(req.query.tzOffset);
    const dateFrom = parseIsoDateBoundary(req.query.dateFrom, false, tzOffsetMinutes);
    const dateTo = parseIsoDateBoundary(req.query.dateTo, true, tzOffsetMinutes);
    const requestedPage = Math.max(1, parseInt(String(req.query.page || '1'), 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(String(req.query.limit || '10'), 10) || 10));

    const filterByStatus: AdmissionStatus | undefined =
      upperStatusParam && upperStatusParam !== 'ALL'
        ? normalizeAdmissionStatus(upperStatusParam)
        : undefined;

    // Fetch all genuine normalized records once from the exact same MongoDB collection / store
    const allRecords = await loadAllNormalizedAdmissions();
    const stats = computeAdmissionStatsFromRecords(allRecords);

    let filtered = allRecords;

    if (filterByStatus) {
      filtered = filtered.filter((item) => item.status === filterByStatus);
    }

    if (dateFrom || dateTo) {
      filtered = filtered.filter((item) => {
        const ts = getSortableTimestamp(item);
        if (!ts) return false;
        if (dateFrom && ts < dateFrom.getTime()) return false;
        if (dateTo && ts > dateTo.getTime()) return false;
        return true;
      });
    }

    if (rawSearch) {
      filtered = filtered.filter((item) => matchesSearchQuery(item, rawSearch));
    }

    const sorted = sortAdmissions(filtered, sortDir);
    const total = sorted.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const effectivePage = Math.min(requestedPage, totalPages);
    const startIdx = (effectivePage - 1) * limit;
    const paginated = sorted.slice(startIdx, startIdx + limit);

    const mongo = getMongoStatus();

    return res.status(200).json({
      success: true,
      data: paginated,
      total,
      page: effectivePage,
      limit,
      totalPages,
      stats,
      database: mongo.mode,
      databaseReason: mongo.reason,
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
 * Uses the exact same collection loader and canonical status mapping as getAdmissions.
 */
export const getAdmissionStats = async (_req: Request, res: Response) => {
  try {
    const { stats } = await getAdmissionStatsSummary(0);
    const mongo = getMongoStatus();

    return res.status(200).json({
      success: true,
      stats,
      database: mongo.mode,
      databaseReason: mongo.reason,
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
      data: normalizeApplicationRecord(record),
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
 * Strictly preserves applicant fields and appends idempotent timestamped status history.
 */
export const updateAdmission = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const oldRaw = await dataStore.findById<any>(COLLECTION, id);
    if (!oldRaw) {
      return res.status(404).json({
        success: false,
        error: 'Admission application not found.',
      });
    }
    const oldRecord = normalizeApplicationRecord(oldRaw);

    const updatePayload: Record<string, any> = {};
    let statusChanged = false;

    if (req.body?.status !== undefined) {
      const requestedRaw = String(req.body.status).trim().toUpperCase();
      if (!ADMISSION_STATUSES.includes(requestedRaw as AdmissionStatus)) {
        return res.status(400).json({
          success: false,
          error: `Invalid status. Allowed values: ${ADMISSION_STATUSES.join(', ')}.`,
        });
      }
      const normalizedStatus = requestedRaw as AdmissionStatus;
      const rawStoredStatus = typeof oldRaw.status === 'string' ? oldRaw.status.trim() : '';

      if (normalizedStatus !== oldRecord.status || rawStoredStatus !== normalizedStatus) {
        statusChanged = normalizedStatus !== oldRecord.status;
        updatePayload.status = normalizedStatus;
        if (statusChanged) {
          const statusNote = sanitizeText(req.body?.statusNote, 400);
          const nextHistory: AdmissionStatusHistoryEntry[] = [
            ...normalizeStatusHistory(oldRecord, oldRecord.status, oldRecord.submittedAt),
            {
              status: normalizedStatus,
              changedAt: new Date().toISOString(),
              changedBy: req.user?.name || 'Administrator',
              changedByEmail: req.user?.email || '',
              note: statusNote || `Status updated from ${oldRecord.status} to ${normalizedStatus}`,
            },
          ];
          updatePayload.statusHistory = nextHistory;
        }
      }
    }

    if (req.body?.adminNotes !== undefined) {
      const cleanedNotes = sanitizeText(req.body.adminNotes, 3000);
      if (cleanedNotes !== (oldRecord.adminNotes || '')) {
        updatePayload.adminNotes = cleanedNotes;
      }
    }

    // Safe against duplicate / no-op status update requests
    if (Object.keys(updatePayload).length === 0) {
      const { stats } = await getAdmissionStatsSummary(0);
      return res.status(200).json({
        success: true,
        message: 'No changes detected.',
        data: oldRecord,
        stats,
      });
    }

    const updatedRaw = await dataStore.update<any>(COLLECTION, id, updatePayload);
    if (!updatedRaw) {
      return res.status(404).json({
        success: false,
        error: 'Admission application not found.',
      });
    }
    const updated = normalizeApplicationRecord(updatedRaw);
    const { stats } = await getAdmissionStatsSummary(0);

    let actionType = 'Update Admission Application';
    if (statusChanged) {
      if (updatePayload.status === 'APPROVED') actionType = 'Approve Admission';
      else if (updatePayload.status === 'REJECTED') actionType = 'Reject Admission';
      else if (updatePayload.status === 'ON HOLD') actionType = 'Hold Admission';
      else if (updatePayload.status === 'UNDER REVIEW') actionType = 'Review Admission';
      else if (updatePayload.status === 'CONTACTED') actionType = 'Contacted Admission';
    }

    await recordActivityLog({
      actionType,
      module: 'Admission Applications',
      description: `${actionType} ${updated.applicationId || id} for "${updated.studentFullName}" (Status: ${updated.status})`,
      affectedRecordId: updated.applicationId || id,
      oldValue: { status: oldRecord.status, adminNotes: oldRecord.adminNotes },
      newValue: { status: updated.status, adminNotes: updated.adminNotes },
      req,
    });

    admissionsRealtimeBus.broadcast('admission:updated', {
      id: updated.id,
      applicationId: updated.applicationId,
      status: updated.status,
      application: updated,
    });

    return res.status(200).json({
      success: true,
      message: 'Admission application updated successfully.',
      data: updated,
      stats,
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

    const { stats } = await getAdmissionStatsSummary(0);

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

    admissionsRealtimeBus.broadcast('admission:deleted', {
      id: oldRecord.id || id,
      applicationId: oldRecord.applicationId,
    });

    return res.status(200).json({
      success: true,
      message: 'Admission application deleted successfully.',
      stats,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error?.message || 'Failed to delete admission application.',
    });
  }
};
