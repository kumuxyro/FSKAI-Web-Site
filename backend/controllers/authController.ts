import { Request, Response } from 'express';
import { ADMIN_SECRET_TOKEN } from '../middleware/auth.js';

export const adminLogin = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !email.trim()) {
    return res.status(400).json({
      success: false,
      error: 'Email is required',
    });
  }

  if (!password || !password.trim()) {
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
      error: 'Invalid Email',
    });
  }

  // Allowed admin emails
  const validAdminEmails = ['ck933244@gmail.com', 'admin@fskai.org', 'admin'];

  if (!validAdminEmails.includes(cleanEmail)) {
    return res.status(401).json({
      success: false,
      error: 'Invalid Email',
    });
  }

  // Check passwords
  const isValidPassword =
    (cleanEmail === 'ck933244@gmail.com' && (password === 'Kumuxyro@123' || password === 'admin123')) ||
    (cleanEmail === 'admin@fskai.org' && (password === 'Kumuxyro@123' || password === 'admin123')) ||
    (cleanEmail === 'admin' && (password === 'Kumuxyro@123' || password === 'admin123'));

  if (!isValidPassword) {
    return res.status(401).json({
      success: false,
      error: 'Incorrect Password',
    });
  }

  const adminName = cleanEmail === 'ck933244@gmail.com' ? 'Hanshi Sunil Gavaskar' : 'Hanshi Sunil Gavaskar';

  return res.status(200).json({
    success: true,
    token: ADMIN_SECRET_TOKEN,
    user: {
      id: 'usr-1',
      name: adminName,
      email: cleanEmail,
      role: 'Super Admin',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
      dojoBranch: 'Central Honbu Dojo, Chennai',
    },
  });
};

export const getAdminProfile = async (req: Request, res: Response) => {
  return res.status(200).json({
    success: true,
    user: {
      id: 'usr-1',
      name: 'Hanshi Sunil Gavaskar',
      email: 'ck933244@gmail.com',
      role: 'Super Admin',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
      dojoBranch: 'Central Honbu Dojo, Chennai',
    },
  });
};

