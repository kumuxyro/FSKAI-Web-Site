import { Request, Response, NextFunction } from 'express';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export const ADMIN_SECRET_TOKEN = 'fskai_admin_jwt_secret_token_2026';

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

  if (token !== ADMIN_SECRET_TOKEN) {
    return res.status(401).json({
      success: false,
      error: 'Invalid or expired admin session token.',
    });
  }

  req.user = {
    id: 'usr-1',
    name: 'Hanshi Sunil Gavaskar',
    email: 'admin@fskai.org',
    role: 'Super Admin',
  };

  next();
};
