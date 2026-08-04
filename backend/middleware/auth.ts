import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export const ADMIN_SECRET_TOKEN = 'fskai_admin_jwt_secret_token_2026';
export const JWT_SECRET = process.env.JWT_SECRET || 'fskai_jwt_secret_key_2026_super_secure';

export const requireAdminAuth = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required. Missing Authorization header.',
    });
  }

  const token = authHeader.replace('Bearer ', '').trim();

  // Allow legacy token or verify JWT
  if (token === ADMIN_SECRET_TOKEN) {
    req.user = {
      id: 'usr-1',
      name: 'Hanshi Sunil Gavaskar',
      email: 'admin@fskai.org',
      role: 'Super Admin',
    };
    return next();
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    req.user = {
      id: decoded.id || 'usr-1',
      name: decoded.name || 'Hanshi Sunil Gavaskar',
      email: decoded.email || 'admin@fskai.org',
      role: decoded.role || 'Super Admin',
    };
    return next();
  } catch (error: any) {
    return res.status(401).json({
      success: false,
      error: 'Invalid or expired authentication token.',
    });
  }
};
