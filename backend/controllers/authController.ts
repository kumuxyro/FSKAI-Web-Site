import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import fs from 'fs/promises';
import existsSync from 'fs';
import path from 'path';
import { Admin } from '../models/Admin.js';
import { isMongoConnected } from '../config/mongodb.js';
import { AuthenticatedRequest, AdminRoleType, getJwtSecret, isSuperAdminRole } from '../middleware/auth.js';
import { recordActivityLog } from '../utils/activityLogger.js';

const LOCAL_ADMINS_FILE = process.env.VERCEL
  ? path.resolve('/tmp', 'fskai-data', 'admins.json')
  : path.join(process.cwd(), 'backend', 'data', 'admins.json');
const DEFAULT_AVATAR =
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop';
const ALLOWED_ROLES: AdminRoleType[] = ['SUPER_ADMIN', 'Super Admin', 'Content Editor', 'Event Manager'];

interface StoredLocalAdmin {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: AdminRoleType;
  avatar: string;
  dojoBranch: string;
  phone: string;
  designation: string;
  bio: string;
  status: string;
  provisionedFromEnv?: boolean;
  recoveryTokenApplied?: string;
  lastLogin: string;
  createdAt: string;
}

async function readLocalAdmins(): Promise<StoredLocalAdmin[]> {
  try {
    const dir = path.dirname(LOCAL_ADMINS_FILE);
    if (!existsSync.existsSync(dir)) {
      await fs.mkdir(dir, { recursive: true });
    }
    if (!existsSync.existsSync(LOCAL_ADMINS_FILE)) {
      return [];
    }
    const raw = await fs.readFile(LOCAL_ADMINS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeLocalAdmins(admins: StoredLocalAdmin[]): Promise<void> {
  const dir = path.dirname(LOCAL_ADMINS_FILE);
  if (!existsSync.existsSync(dir)) {
    await fs.mkdir(dir, { recursive: true });
  }
  await fs.writeFile(LOCAL_ADMINS_FILE, JSON.stringify(admins, null, 2), 'utf-8');
}

function normalizeStoredRole(role: unknown): AdminRoleType {
  if (typeof role === 'string' && isSuperAdminRole(role)) {
    return 'SUPER_ADMIN';
  }
  if (role === 'Content Editor' || role === 'Event Manager') {
    return role;
  }
  return 'Content Editor';
}

function sanitizeAdminUser(admin: any) {
  const canonicalRole = normalizeStoredRole(admin.role);
  return {
    id: String(admin.id || admin._id || ''),
    name: String(admin.name || 'Administrator'),
    email: String(admin.email || '').trim().toLowerCase(),
    role: canonicalRole,
    avatar: String(admin.avatar || DEFAULT_AVATAR),
    dojoBranch: String(admin.dojoBranch || 'Central Honbu Dojo'),
    phone: String(admin.phone || ''),
    designation: String(admin.designation || 'Administrator'),
    bio: String(admin.bio || ''),
    status: String(admin.status || 'active'),
    lastLogin: admin.lastLogin || admin.updatedAt || new Date().toISOString(),
    createdAt: admin.createdAt || new Date().toISOString(),
  };
}

function signAdminToken(user: ReturnType<typeof sanitizeAdminUser>): string {
  return jwt.sign(
    {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
    },
    getJwtSecret(),
    { algorithm: 'HS256', expiresIn: '24h' }
  );
}

export type SuperAdminProvisionResult =
  | { status: 'created'; email: string }
  | { status: 'migrated'; previousEmail: string; email: string }
  | { status: 'recovered'; email: string }
  | { status: 'existing'; email: string }
  | { status: 'unconfigured' };

/**
 * Idempotent, single-Super-Admin provisioning using server-side environment variables
 * (ADMIN_EMAIL and ADMIN_PASSWORD) as the production source of truth.
 * - Creates the single SUPER_ADMIN if none exists (lowercase email, bcrypt cost-12 hash).
 * - If an outdated Super Admin email exists (different from configured ADMIN_EMAIL),
 *   migrates that single Super Admin record in-place without creating duplicates or
 *   deleting any CMS data.
 * - If a legacy record for ADMIN_EMAIL exists without provisionedFromEnv=true, reconciles
 *   the bcrypt hash once so initial login succeeds.
 * - On all subsequent redeployments, preserves the existing account and password untouched
 *   unless a new one-time ADMIN_RECOVERY_TOKEN (or ADMIN_FORCE_RECOVERY=true) is explicitly set.
 */
export async function ensurePermanentSuperAdmin(): Promise<SuperAdminProvisionResult> {
  const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const envPassword = process.env.ADMIN_PASSWORD?.trim();
  const recoveryToken = process.env.ADMIN_RECOVERY_TOKEN?.trim() || '';
  const forceRecovery = process.env.ADMIN_FORCE_RECOVERY === 'true';

  if (!envEmail || !envPassword) {
    console.warn(
      '[FSKAI Auth] ADMIN_EMAIL or ADMIN_PASSWORD is not configured in server environment variables.'
    );
    return { status: 'unconfigured' };
  }

  if (isMongoConnected()) {
    // 1. Check if the configured ADMIN_EMAIL already exists
    const existingByEmail = await Admin.findOne({ email: envEmail });
    if (existingByEmail) {
      let dirty = false;
      let recovered = false;

      if (existingByEmail.role !== 'SUPER_ADMIN') {
        existingByEmail.role = 'SUPER_ADMIN';
        dirty = true;
      }

      if (existingByEmail.status !== 'active') {
        existingByEmail.status = 'active';
        dirty = true;
      }

      const shouldRunOneTimeRecovery =
        forceRecovery ||
        (Boolean(recoveryToken) && existingByEmail.recoveryTokenApplied !== recoveryToken);

      if (shouldRunOneTimeRecovery) {
        existingByEmail.password = envPassword;
        existingByEmail.provisionedFromEnv = true;
        if (recoveryToken) {
          existingByEmail.recoveryTokenApplied = recoveryToken;
        }
        dirty = true;
        recovered = true;
      } else if (!existingByEmail.provisionedFromEnv) {
        // One-time reconciliation for legacy pre-provisioning DB records
        const matchesEnv =
          typeof existingByEmail.password === 'string' && existingByEmail.password.length > 0
            ? await existingByEmail.comparePassword(envPassword)
            : false;
        if (!matchesEnv) {
          existingByEmail.password = envPassword;
          recovered = true;
        }
        existingByEmail.provisionedFromEnv = true;
        dirty = true;
      }

      if (dirty) {
        await existingByEmail.save();
        if (recovered) {
          console.log(`[FSKAI Auth] Reconciled permanent Super Admin credentials for ${envEmail}`);
          return { status: 'recovered', email: envEmail };
        }
      }

      return { status: 'existing', email: existingByEmail.email };
    }

    // 2. Check if a legacy Super Admin exists under an outdated email — migrate in-place (no duplicates)
    const existingSuper = await Admin.findOne({
      role: { $in: ['SUPER_ADMIN', 'Super Admin'] },
    });
    if (existingSuper) {
      const previousEmail = existingSuper.email;
      existingSuper.email = envEmail;
      existingSuper.role = 'SUPER_ADMIN';
      existingSuper.status = 'active';
      existingSuper.password = envPassword;
      existingSuper.provisionedFromEnv = true;
      if (recoveryToken) {
        existingSuper.recoveryTokenApplied = recoveryToken;
      }
      await existingSuper.save();
      console.log(
        `[FSKAI Auth] Migrated designated Super Admin in-place from ${previousEmail} to ${envEmail}`
      );
      return { status: 'migrated', previousEmail, email: envEmail };
    }

    // 3. Provision single designated Super Admin (password hashed via bcrypt cost 12 in pre-save hook)
    try {
      await Admin.create({
        email: envEmail,
        password: envPassword,
        name: 'FSKAI Super Admin',
        role: 'SUPER_ADMIN',
        avatar: DEFAULT_AVATAR,
        dojoBranch: 'Central Honbu Dojo, Chennai',
        designation: 'Chief Administrator',
        status: 'active',
        provisionedFromEnv: true,
        recoveryTokenApplied: recoveryToken,
      });
      console.log(`[FSKAI Auth] Permanent Super Admin provisioned in MongoDB for ${envEmail}`);
      return { status: 'created', email: envEmail };
    } catch (err: any) {
      // Handle concurrent cold-start unique email race idempotently
      if (err?.code === 11000) {
        return { status: 'existing', email: envEmail };
      }
      throw err;
    }
  }

  // Local fallback store when MongoDB is unavailable
  const admins = await readLocalAdmins();
  const existingLocal = admins.find((a) => a.email.toLowerCase() === envEmail);
  if (existingLocal) {
    let dirty = false;
    let recovered = false;

    if (existingLocal.role !== 'SUPER_ADMIN') {
      existingLocal.role = 'SUPER_ADMIN';
      dirty = true;
    }
    if (existingLocal.status !== 'active') {
      existingLocal.status = 'active';
      dirty = true;
    }

    const shouldRunOneTimeRecovery =
      forceRecovery ||
      (Boolean(recoveryToken) && existingLocal.recoveryTokenApplied !== recoveryToken);

    if (shouldRunOneTimeRecovery) {
      const salt = await bcrypt.genSalt(12);
      existingLocal.passwordHash = await bcrypt.hash(envPassword, salt);
      existingLocal.provisionedFromEnv = true;
      if (recoveryToken) {
        existingLocal.recoveryTokenApplied = recoveryToken;
      }
      dirty = true;
      recovered = true;
    } else if (!existingLocal.provisionedFromEnv) {
      const matchesEnv =
        typeof existingLocal.passwordHash === 'string' && existingLocal.passwordHash.length > 0
          ? await bcrypt.compare(envPassword, existingLocal.passwordHash)
          : false;
      if (!matchesEnv) {
        const salt = await bcrypt.genSalt(12);
        existingLocal.passwordHash = await bcrypt.hash(envPassword, salt);
        recovered = true;
      }
      existingLocal.provisionedFromEnv = true;
      dirty = true;
    }

    if (dirty) {
      await writeLocalAdmins(admins);
      if (recovered) {
        return { status: 'recovered', email: existingLocal.email };
      }
    }
    return { status: 'existing', email: existingLocal.email };
  }

  const existingLocalSuper = admins.find((a) => isSuperAdminRole(a.role));
  if (existingLocalSuper) {
    const previousEmail = existingLocalSuper.email;
    const salt = await bcrypt.genSalt(12);
    existingLocalSuper.email = envEmail;
    existingLocalSuper.role = 'SUPER_ADMIN';
    existingLocalSuper.status = 'active';
    existingLocalSuper.passwordHash = await bcrypt.hash(envPassword, salt);
    existingLocalSuper.provisionedFromEnv = true;
    if (recoveryToken) {
      existingLocalSuper.recoveryTokenApplied = recoveryToken;
    }
    await writeLocalAdmins(admins);
    return { status: 'migrated', previousEmail, email: envEmail };
  }

  const salt = await bcrypt.genSalt(12);
  const passwordHash = await bcrypt.hash(envPassword, salt);
  admins.push({
    id: `adm-super-admin`,
    name: 'FSKAI Super Admin',
    email: envEmail,
    passwordHash,
    role: 'SUPER_ADMIN',
    avatar: DEFAULT_AVATAR,
    dojoBranch: 'Central Honbu Dojo, Chennai',
    phone: '',
    designation: 'Chief Administrator',
    bio: '',
    status: 'active',
    provisionedFromEnv: true,
    recoveryTokenApplied: recoveryToken,
    lastLogin: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  });
  await writeLocalAdmins(admins);
  return { status: 'created', email: envEmail };
}

export const adminLogin = async (req: Request, res: Response) => {
  const { email, password } = req.body || {};

  if (typeof email !== 'string' || !email.trim()) {
    return res.status(400).json({
      success: false,
      error: 'Email is required',
    });
  }

  if (typeof password !== 'string' || !password) {
    return res.status(400).json({
      success: false,
      error: 'Password is required',
    });
  }

  const cleanEmail = email.trim().toLowerCase();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(cleanEmail)) {
    return res.status(400).json({
      success: false,
      error: 'Please enter a valid email address',
    });
  }

  try {
    await ensurePermanentSuperAdmin();

    if (isMongoConnected()) {
      const adminUser = await Admin.findOne({ email: cleanEmail });

      if (!adminUser) {
        return res.status(401).json({
          success: false,
          error: 'Invalid email or password',
        });
      }

      if (adminUser.status === 'inactive' || adminUser.status === 'suspended') {
        return res.status(403).json({
          success: false,
          error: 'This administrator account is currently inactive.',
        });
      }

      const isMatch = await adminUser.comparePassword(password);
      if (!isMatch) {
        return res.status(401).json({
          success: false,
          error: 'Invalid email or password',
        });
      }

      adminUser.lastLogin = new Date();
      await adminUser.save();

      const safeUser = sanitizeAdminUser(adminUser);
      const token = signAdminToken(safeUser);

      await recordActivityLog({
        adminName: safeUser.name,
        adminEmail: safeUser.email,
        adminRole: safeUser.role,
        adminAvatar: safeUser.avatar,
        actionType: 'LOGIN',
        module: 'Authentication',
        description: `Administrator ${safeUser.email} signed into CMS Dashboard`,
        affectedRecordId: safeUser.id,
        req,
      });

      return res.status(200).json({
        success: true,
        token,
        user: safeUser,
      });
    }

    // Local bcrypt-backed store when MongoDB is not connected
    const localAdmins = await readLocalAdmins();
    const adminUser = localAdmins.find((a) => a.email.toLowerCase() === cleanEmail);

    if (!adminUser) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password',
      });
    }

    if (adminUser.status === 'inactive' || adminUser.status === 'suspended') {
      return res.status(403).json({
        success: false,
        error: 'This administrator account is currently inactive.',
      });
    }

    const isMatch = await bcrypt.compare(password, adminUser.passwordHash);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password',
      });
    }

    adminUser.lastLogin = new Date().toISOString();
    await writeLocalAdmins(localAdmins);

    const safeUser = sanitizeAdminUser(adminUser);
    const token = signAdminToken(safeUser);

    await recordActivityLog({
      adminName: safeUser.name,
      adminEmail: safeUser.email,
      adminRole: safeUser.role,
      adminAvatar: safeUser.avatar,
      actionType: 'LOGIN',
      module: 'Authentication',
      description: `Administrator ${safeUser.email} signed into CMS Dashboard`,
      affectedRecordId: safeUser.id,
      req,
    });

    return res.status(200).json({
      success: true,
      token,
      user: safeUser,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Authentication failed',
    });
  }
};

export const adminLogout = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (req.user) {
      await recordActivityLog({
        adminName: req.user.name,
        adminEmail: req.user.email,
        adminRole: req.user.role,
        adminAvatar: req.user.avatar,
        actionType: 'LOGOUT',
        module: 'Authentication',
        description: `Administrator ${req.user.email} signed out of CMS Dashboard`,
        affectedRecordId: req.user.id,
        req,
      });
    }
    return res.status(200).json({ success: true, message: 'Signed out successfully' });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message || 'Logout failed' });
  }
};

export const getAdminProfile = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const authUser = req.user;
    if (!authUser) {
      return res.status(401).json({ success: false, error: 'Authentication required' });
    }

    if (isMongoConnected()) {
      const adminUser = await (Admin as any).findOne({ email: authUser.email });
      if (!adminUser) {
        return res.status(404).json({ success: false, error: 'Administrator account not found' });
      }
      return res.status(200).json({
        success: true,
        user: sanitizeAdminUser(adminUser),
      });
    }

    const localAdmins = await readLocalAdmins();
    const adminUser = localAdmins.find((a) => a.email === authUser.email || a.id === authUser.id);
    if (!adminUser) {
      return res.status(404).json({ success: false, error: 'Administrator account not found' });
    }

    return res.status(200).json({
      success: true,
      user: sanitizeAdminUser(adminUser),
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch admin profile',
    });
  }
};

export const updateAdminProfile = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const authUser = req.user;
    if (!authUser) {
      return res.status(401).json({ success: false, error: 'Authentication required' });
    }

    const { name, email, password, avatar, phone, designation, bio, dojoBranch } = req.body;

    if (password !== undefined && password !== '' && (typeof password !== 'string' || password.trim().length < 8)) {
      return res.status(400).json({
        success: false,
        error: 'New password must be at least 8 characters long.',
      });
    }

    if (isMongoConnected()) {
      let adminUser = await (Admin as any).findOne({ email: authUser.email });
      if (!adminUser && authUser.id) {
        adminUser = await (Admin as any).findById(authUser.id);
      }

      if (!adminUser) {
        return res.status(404).json({ success: false, error: 'Administrator account not found' });
      }

      if (typeof name === 'string') adminUser.name = name.trim();
      if (typeof email === 'string' && email.trim() !== '') adminUser.email = email.trim().toLowerCase();
      if (typeof avatar === 'string') adminUser.avatar = avatar.trim();
      if (typeof phone === 'string') adminUser.phone = phone.trim();
      if (typeof designation === 'string') adminUser.designation = designation.trim();
      if (typeof bio === 'string') adminUser.bio = bio.trim();
      if (typeof dojoBranch === 'string') adminUser.dojoBranch = dojoBranch.trim();
      if (typeof password === 'string' && password.trim() !== '') {
        adminUser.password = password.trim();
      }

      await adminUser.save();
      const safeUser = sanitizeAdminUser(adminUser);
      const refreshedToken = signAdminToken(safeUser);

      await recordActivityLog({
        actionType: password && password.trim() !== '' ? 'Change Password' : 'Update Profile',
        module: 'Profile',
        description: `Updated administrator profile settings for ${safeUser.email}`,
        affectedRecordId: safeUser.id,
        newValue: { name: safeUser.name, email: safeUser.email, role: safeUser.role, dojoBranch: safeUser.dojoBranch },
        req,
      });

      return res.status(200).json({
        success: true,
        message: 'Changes Saved Successfully',
        token: refreshedToken,
        user: safeUser,
      });
    }

    const localAdmins = await readLocalAdmins();
    const idx = localAdmins.findIndex((a) => a.email === authUser.email || a.id === authUser.id);
    if (idx === -1) {
      return res.status(404).json({ success: false, error: 'Administrator account not found' });
    }

    const current = localAdmins[idx];
    if (typeof name === 'string') current.name = name.trim();
    if (typeof email === 'string' && email.trim() !== '') current.email = email.trim().toLowerCase();
    if (typeof avatar === 'string') current.avatar = avatar.trim();
    if (typeof phone === 'string') current.phone = phone.trim();
    if (typeof designation === 'string') current.designation = designation.trim();
    if (typeof bio === 'string') current.bio = bio.trim();
    if (typeof dojoBranch === 'string') current.dojoBranch = dojoBranch.trim();
    if (typeof password === 'string' && password.trim() !== '') {
      const salt = await bcrypt.genSalt(10);
      current.passwordHash = await bcrypt.hash(password.trim(), salt);
    }

    localAdmins[idx] = current;
    await writeLocalAdmins(localAdmins);

    const safeUser = sanitizeAdminUser(current);
    const refreshedToken = signAdminToken(safeUser);

    await recordActivityLog({
      actionType: password && password.trim() !== '' ? 'Change Password' : 'Update Profile',
      module: 'Profile',
      description: `Updated administrator profile settings for ${safeUser.email}`,
      affectedRecordId: safeUser.id,
      newValue: { name: safeUser.name, email: safeUser.email, role: safeUser.role, dojoBranch: safeUser.dojoBranch },
      req,
    });

    return res.status(200).json({
      success: true,
      message: 'Changes Saved Successfully',
      token: refreshedToken,
      user: safeUser,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to update admin profile',
    });
  }
};

export const getAllAdmins = async (_req: AuthenticatedRequest, res: Response) => {
  try {
    if (isMongoConnected()) {
      const admins = await (Admin as any).find({}).select('-password').sort({ createdAt: -1 });
      return res.status(200).json({
        success: true,
        data: admins.map((a: any) => sanitizeAdminUser(a)),
      });
    }

    const localAdmins = await readLocalAdmins();
    return res.status(200).json({
      success: true,
      data: localAdmins.map((a) => sanitizeAdminUser(a)),
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const createAdminUser = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { name, email, password, role, avatar, phone, designation, bio } = req.body;
    if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || password.length < 8) {
      return res.status(400).json({
        success: false,
        error: 'A valid email and a password of at least 8 characters are required.',
      });
    }

    const cleanEmail = email.trim().toLowerCase();
    const safeRole: AdminRoleType = normalizeStoredRole(role);

    if (isSuperAdminRole(safeRole)) {
      return res.status(409).json({
        success: false,
        error: 'Only one designated Super Admin account is permitted.',
      });
    }

    if (isMongoConnected()) {
      const existing = await Admin.findOne({ email: cleanEmail });
      if (existing) {
        return res.status(400).json({ success: false, error: 'An admin with this email already exists' });
      }

      const newAdmin = await (Admin as any).create({
        name: typeof name === 'string' && name.trim() ? name.trim() : 'Admin User',
        email: cleanEmail,
        password,
        role: safeRole,
        avatar: typeof avatar === 'string' && avatar.trim() ? avatar.trim() : DEFAULT_AVATAR,
        phone: typeof phone === 'string' ? phone.trim() : '',
        designation: typeof designation === 'string' && designation.trim() ? designation.trim() : 'Administrator',
        bio: typeof bio === 'string' ? bio.trim() : '',
        status: 'active',
      });

      const safeUser = sanitizeAdminUser(newAdmin);

      await recordActivityLog({
        actionType: 'CREATE',
        module: 'Admins',
        description: `Created new administrator account for ${safeUser.email} (${safeUser.role})`,
        affectedRecordId: safeUser.id,
        newValue: { name: safeUser.name, email: safeUser.email, role: safeUser.role },
        req,
      });

      return res.status(201).json({
        success: true,
        message: 'Changes Saved Successfully',
        data: safeUser,
      });
    }

    const localAdmins = await readLocalAdmins();
    if (localAdmins.some((a) => a.email === cleanEmail)) {
      return res.status(400).json({ success: false, error: 'An admin with this email already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);
    const created: StoredLocalAdmin = {
      id: `adm-${Date.now()}`,
      name: typeof name === 'string' && name.trim() ? name.trim() : 'Admin User',
      email: cleanEmail,
      passwordHash,
      role: safeRole,
      avatar: typeof avatar === 'string' && avatar.trim() ? avatar.trim() : DEFAULT_AVATAR,
      dojoBranch: 'Central Honbu Dojo',
      phone: typeof phone === 'string' ? phone.trim() : '',
      designation: typeof designation === 'string' && designation.trim() ? designation.trim() : 'Administrator',
      bio: typeof bio === 'string' ? bio.trim() : '',
      status: 'active',
      lastLogin: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };

    localAdmins.unshift(created);
    await writeLocalAdmins(localAdmins);
    const safeUser = sanitizeAdminUser(created);

    await recordActivityLog({
      actionType: 'CREATE',
      module: 'Admins',
      description: `Created new administrator account for ${safeUser.email} (${safeUser.role})`,
      affectedRecordId: safeUser.id,
      newValue: { name: safeUser.name, email: safeUser.email, role: safeUser.role },
      req,
    });

    return res.status(201).json({
      success: true,
      message: 'Changes Saved Successfully',
      data: safeUser,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const updateAdminUser = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, email, role, avatar, phone, designation, bio, status, password } = req.body;

    if (isMongoConnected()) {
      const admin = await (Admin as any).findById(id);
      if (!admin) {
        return res.status(404).json({ success: false, error: 'Admin not found' });
      }

      if (typeof name === 'string') admin.name = name.trim();
      if (typeof email === 'string' && email.trim()) admin.email = email.trim().toLowerCase();
      if (ALLOWED_ROLES.includes(role)) {
        const nextRole = normalizeStoredRole(role);
        if (isSuperAdminRole(nextRole) && !isSuperAdminRole(admin.role)) {
          return res.status(409).json({
            success: false,
            error: 'Only one designated Super Admin account is permitted.',
          });
        }
        admin.role = nextRole;
      }
      if (typeof avatar === 'string') admin.avatar = avatar.trim();
      if (typeof phone === 'string') admin.phone = phone.trim();
      if (typeof designation === 'string') admin.designation = designation.trim();
      if (typeof bio === 'string') admin.bio = bio.trim();
      if (typeof status === 'string') admin.status = status;
      if (typeof password === 'string' && password.trim().length >= 8) admin.password = password.trim();

      await admin.save();
      const safeUser = sanitizeAdminUser(admin);
      return res.status(200).json({ success: true, message: 'Changes Saved Successfully', data: safeUser });
    }

    const localAdmins = await readLocalAdmins();
    const idx = localAdmins.findIndex((a) => a.id === id);
    if (idx === -1) {
      return res.status(404).json({ success: false, error: 'Admin not found' });
    }

    const admin = localAdmins[idx];
    if (typeof name === 'string') admin.name = name.trim();
    if (typeof email === 'string' && email.trim()) admin.email = email.trim().toLowerCase();
    if (ALLOWED_ROLES.includes(role)) {
      const nextRole = normalizeStoredRole(role);
      if (isSuperAdminRole(nextRole) && !isSuperAdminRole(admin.role)) {
        return res.status(409).json({
          success: false,
          error: 'Only one designated Super Admin account is permitted.',
        });
      }
      admin.role = nextRole;
    }
    if (typeof avatar === 'string') admin.avatar = avatar.trim();
    if (typeof phone === 'string') admin.phone = phone.trim();
    if (typeof designation === 'string') admin.designation = designation.trim();
    if (typeof bio === 'string') admin.bio = bio.trim();
    if (typeof status === 'string') admin.status = status;
    if (typeof password === 'string' && password.trim().length >= 8) {
      const salt = await bcrypt.genSalt(10);
      admin.passwordHash = await bcrypt.hash(password.trim(), salt);
    }

    localAdmins[idx] = admin;
    await writeLocalAdmins(localAdmins);

    return res.status(200).json({
      success: true,
      message: 'Changes Saved Successfully',
      data: sanitizeAdminUser(admin),
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteAdminUser = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    if (req.user?.id === id) {
      return res.status(400).json({
        success: false,
        error: 'You cannot delete your own active administrator account.',
      });
    }

    if (isMongoConnected()) {
      const total = await (Admin as any).countDocuments();
      if (total <= 1) {
        return res.status(400).json({
          success: false,
          error: 'Cannot delete the last remaining administrator account.',
        });
      }
      await (Admin as any).findByIdAndDelete(id);
    } else {
      const localAdmins = await readLocalAdmins();
      if (localAdmins.length <= 1) {
        return res.status(400).json({
          success: false,
          error: 'Cannot delete the last remaining administrator account.',
        });
      }
      const nextAdmins = localAdmins.filter((a) => a.id !== id);
      await writeLocalAdmins(nextAdmins);
    }

    await recordActivityLog({
      actionType: 'DELETE',
      module: 'Admins',
      description: `Deleted administrator account ID ${id}`,
      affectedRecordId: id,
      req,
    });
    return res.status(200).json({ success: true, message: 'Admin account deleted' });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
