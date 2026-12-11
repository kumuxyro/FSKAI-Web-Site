import crypto from 'crypto';
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export type AdminRoleType = 'SUPER_ADMIN' | 'Super Admin' | 'Content Editor' | 'Event Manager';

export function isSuperAdminRole(role?: string | null): boolean {
  return role === 'SUPER_ADMIN' || role === 'Super Admin';
}

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    name: string;
    email: string;
    role: AdminRoleType;
    avatar?: string;
  };
}

// Use configured JWT_SECRET from environment, or generate a cryptographically secure per-process fallback
const EPHEMERAL_FALLBACK_SECRET = crypto.randomBytes(32).toString('hex');

export function getJwtSecret(): string {
  const envSecret = process.env.JWT_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return envSecret;
  }
  return EPHEMERAL_FALLBACK_SECRET;
}

export const requireAdminAuth = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required. Please sign in as an authorized administrator.',
    });
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return res.status(401).json({
      success: false,
      error: 'Authentication token is missing.',
    });
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret(), { algorithms: ['HS256'] }) as Record<string, any>;
    if (!decoded || typeof decoded.email !== 'string' || typeof decoded.role !== 'string') {
      return res.status(401).json({
        success: false,
        error: 'Invalid authentication token payload.',
      });
    }

    req.user = {
      id: String(decoded.id || ''),
      name: String(decoded.name || 'Administrator'),
      email: decoded.email,
      role: decoded.role as AdminRoleType,
      avatar: typeof decoded.avatar === 'string' ? decoded.avatar : undefined,
    };

    return next();
  } catch {
    return res.status(401).json({
      success: false,
      error: 'Invalid or expired authentication token. Please sign in again.',
    });
  }
};

export const requireRole = (...allowedRoles: AdminRoleType[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required.',
      });
    }

    const userIsSuper = isSuperAdminRole(req.user.role);
    const superAllowed = allowedRoles.some((r) => isSuperAdminRole(r));
    const authorized =
      allowedRoles.includes(req.user.role) || (userIsSuper && superAllowed);

    if (!authorized) {
      return res.status(403).json({
        success: false,
        error: 'Access denied. You do not have permission to perform this action.',
      });
    }

    return next();
  };
};
