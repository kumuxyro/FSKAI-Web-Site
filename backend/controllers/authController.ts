import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import fs from 'fs/promises';
import existsSync from 'fs';
import path from 'path';
import { Admin } from '../models/Admin.js';
import { isMongoConnected } from '../config/mongodb.js';
import { AuthenticatedRequest, AdminRoleType, getJwtSecret } from '../middleware/auth.js';
import { recordActivityLog } from '../utils/activityLogger.js';

const LOCAL_ADMINS_FILE = process.env.VERCEL
  ? path.resolve('/tmp', 'fskai-data', 'admins.json')
  : path.join(process.cwd(), 'backend', 'data', 'admins.json');
const DEFAULT_AVATAR =
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop';
const ALLOWED_ROLES: AdminRoleType[] = ['Super Admin', 'Content Editor', 'Event Manager'];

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

function sanitizeAdminUser(admin: any) {
  return {
    id: String(admin.id || admin._id || ''),
    name: String(admin.name || 'Administrator'),
    email: String(admin.email || ''),
    role: (ALLOWED_ROLES.includes(admin.role) ? admin.role : 'Content Editor') as AdminRoleType,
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

async function hasAnyAdmin(): Promise<boolean> {
  if (isMongoConnected()) {
    const count = await (Admin as any).countDocuments();
    return count > 0;
  }
  const localAdmins = await readLocalAdmins();
  return localAdmins.length > 0;
}

async function ensureEnvBootstrapAdmin(): Promise<void> {
  const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const envPassword = process.env.ADMIN_PASSWORD?.trim();
  if (!envEmail || !envPassword) return;

  if (isMongoConnected()) {
    const existing = await (Admin as any).findOne({ email: envEmail });
    if (!existing) {
      await (Admin as any).create({
        email: envEmail,
        password: envPassword,
        name: 'FSKAI Chief Administrator',
        role: 'Super Admin',
        avatar: DEFAULT_AVATAR,
        designation: 'Chief Administrator',
        status: 'active',
      });
    }
  } else {
    const admins = await readLocalAdmins();
    if (!admins.some((a) => a.email === envEmail)) {
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(envPassword, salt);
      admins.push({
        id: `adm-${Date.now()}`,
        name: 'FSKAI Chief Administrator',
        email: envEmail,
        passwordHash,
        role: 'Super Admin',
        avatar: DEFAULT_AVATAR,
        dojoBranch: 'Central Honbu Dojo',
        phone: '',
        designation: 'Chief Administrator',
        bio: '',
        status: 'active',
        lastLogin: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      });
      await writeLocalAdmins(admins);
    }
  }
}

export const getAdminSetupStatus = async (_req: Request, res: Response) => {
  try {
    await ensureEnvBootstrapAdmin();
    const adminExists = await hasAnyAdmin();
    const envConfigured = Boolean(process.env.ADMIN_EMAIL?.trim() && process.env.ADMIN_PASSWORD?.trim());
    return res.status(200).json({
      success: true,
      needsSetup: !adminExists && !envConfigured,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to check admin setup status',
    });
  }
};

export const setupInitialAdmin = async (req: Request, res: Response) => {
  try {
    await ensureEnvBootstrapAdmin();
    const adminExists = await hasAnyAdmin();
    const envConfigured = Boolean(process.env.ADMIN_EMAIL?.trim() && process.env.ADMIN_PASSWORD?.trim());

    if (adminExists || envConfigured) {
      return res.status(403).json({
        success: false,
        error: 'Initial administrator setup is already completed.',
      });
    }

    const { name, email, password } = req.body;
    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ success: false, error: 'Valid email and password are required.' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({ success: false, error: 'Please provide a valid email address.' });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        error: 'Password must be at least 8 characters long.',
      });
    }

    const cleanName = typeof name === 'string' && name.trim() ? name.trim() : 'FSKAI Administrator';
    let safeUser: ReturnType<typeof sanitizeAdminUser>;

    if (isMongoConnected()) {
      const created = await (Admin as any).create({
        name: cleanName,
        email: cleanEmail,
        password,
        role: 'Super Admin',
        avatar: DEFAULT_AVATAR,
        designation: 'Chief Administrator',
        status: 'active',
        lastLogin: new Date(),
      });
      safeUser = sanitizeAdminUser(created);
    } else {
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(password, salt);
      const created: StoredLocalAdmin = {
        id: `adm-${Date.now()}`,
        name: cleanName,
        email: cleanEmail,
        passwordHash,
        role: 'Super Admin',
        avatar: DEFAULT_AVATAR,
        dojoBranch: 'Central Honbu Dojo',
        phone: '',
        designation: 'Chief Administrator',
        bio: '',
        status: 'active',
        lastLogin: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      };
      await writeLocalAdmins([created]);
      safeUser = sanitizeAdminUser(created);
    }

    const token = signAdminToken(safeUser);

    await recordActivityLog({
      adminName: safeUser.name,
      adminEmail: safeUser.email,
      adminRole: safeUser.role,
      adminAvatar: safeUser.avatar,
      actionType: 'CREATE',
      module: 'Authentication',
      description: `Initial Super Admin account configured for ${safeUser.email}`,
      affectedRecordId: safeUser.id,
      req,
    });

    return res.status(201).json({
      success: true,
      token,
      user: safeUser,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to complete initial admin setup',
    });
  }
};

export const adminLogin = async (req: Request, res: Response) => {
  const { email, password } = req.body;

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
    await ensureEnvBootstrapAdmin();

    // Check env override if configured
    const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const envPassword = process.env.ADMIN_PASSWORD?.trim();

    if (isMongoConnected()) {
      const adminUser = await (Admin as any).findOne({ email: cleanEmail });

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

      const envMatch = Boolean(envEmail && envPassword && cleanEmail === envEmail && password === envPassword);
      const isMatch = envMatch || (await adminUser.comparePassword(password));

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
    const adminUser = localAdmins.find((a) => a.email === cleanEmail);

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

    const envMatch = Boolean(envEmail && envPassword && cleanEmail === envEmail && password === envPassword);
    const isMatch = envMatch || (await bcrypt.compare(password, adminUser.passwordHash));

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
    const safeRole: AdminRoleType = ALLOWED_ROLES.includes(role) ? role : 'Content Editor';

    if (isMongoConnected()) {
      const existing = await (Admin as any).findOne({ email: cleanEmail });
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
      if (ALLOWED_ROLES.includes(role)) admin.role = role;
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
    if (ALLOWED_ROLES.includes(role)) admin.role = role;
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
