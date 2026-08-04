import { Request, Response } from 'express';
import { ADMIN_SECRET_TOKEN } from '../middleware/auth.js';

export const adminLogin = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      error: 'Please enter both admin email address and password.',
    });
  }

  // Admin login check (admin@fskai.org / admin123)
  if (
    (email.toLowerCase() === 'admin@fskai.org' || email.toLowerCase() === 'admin') &&
    (password === 'admin123' || password === 'admin')
  ) {
    return res.status(200).json({
      success: true,
      token: ADMIN_SECRET_TOKEN,
      user: {
        id: 'usr-1',
        name: 'Hanshi Sunil Gavaskar',
        email: 'admin@fskai.org',
        role: 'Super Admin',
        avatar:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
        dojoBranch: 'Central Honbu Dojo, Mumbai',
      },
    });
  }

  return res.status(401).json({
    success: false,
    error: 'Invalid admin credentials. Please check your email and password.',
  });
};

export const getAdminProfile = async (req: Request, res: Response) => {
  return res.status(200).json({
    success: true,
    user: {
      id: 'usr-1',
      name: 'Hanshi Sunil Gavaskar',
      email: 'admin@fskai.org',
      role: 'Super Admin',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
      dojoBranch: 'Central Honbu Dojo, Mumbai',
    },
  });
};
