import React, { createContext, useContext, useState, useEffect } from 'react';
import { AdminUser, AdminRole } from '../types/admin';
import {
  loginAdminApi,
  logoutAdminApi,
  setupInitialAdminApi,
  updateAdminProfileApi,
  removeAuthToken,
  setAuthToken,
  setUnauthorizedHandler,
} from '../services/api';

interface AdminAuthContextType {
  user: AdminUser | null;
  isAuthenticated: boolean;
  login: (
    email: string,
    password?: string
  ) => Promise<{ success: boolean; error?: string }>;
  setupInitialAdmin: (
    name: string,
    email: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateProfile: (
    updatedFields: Partial<AdminUser> & { password?: string }
  ) => Promise<{ success: boolean; error?: string }>;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

const normalizeUser = (raw: any, fallbackEmail: string): AdminUser => ({
  id: raw?.id || '',
  name: raw?.name || 'Administrator',
  email: raw?.email || fallbackEmail,
  role: (raw?.role as AdminRole) || 'Content Editor',
  avatar:
    raw?.avatar ||
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
  dojoBranch: raw?.dojoBranch || 'Central Honbu Dojo, Chennai',
  phone: raw?.phone || '',
  designation: raw?.designation || 'Administrator',
  bio: raw?.bio || '',
  status: raw?.status || 'active',
  lastLogin: new Date().toISOString(),
  createdAt: raw?.createdAt || new Date().toISOString(),
});

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AdminUser | null>(null);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setUser(null);
    });
    return () => {
      setUnauthorizedHandler(null);
    };
  }, []);

  const login = async (
    email: string,
    password?: string
  ): Promise<{ success: boolean; error?: string }> => {
    if (!email || !email.trim()) {
      return { success: false, error: 'Email is required' };
    }
    if (!password || !password.trim()) {
      return { success: false, error: 'Password is required' };
    }

    try {
      const res = await loginAdminApi(email.trim(), password);
      if (res && res.success && res.user) {
        if (res.token) {
          setAuthToken(res.token);
        }
        setUser(normalizeUser(res.user, email.trim()));
        return { success: true };
      }
      return { success: false, error: res?.error || 'Invalid credentials' };
    } catch (err: any) {
      return {
        success: false,
        error: err.message || 'Login failed. Please verify email and password.',
      };
    }
  };

  const setupInitialAdmin = async (
    name: string,
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await setupInitialAdminApi({ name: name.trim(), email: email.trim(), password });
      if (res && res.success && res.user) {
        if (res.token) {
          setAuthToken(res.token);
        }
        setUser(normalizeUser(res.user, email.trim()));
        return { success: true };
      }
      return { success: false, error: res?.error || 'Initial setup failed' };
    } catch (err: any) {
      return {
        success: false,
        error: err.message || 'Failed to complete initial administrator setup.',
      };
    }
  };

  const logout = async () => {
    await logoutAdminApi();
    removeAuthToken();
    setUser(null);
  };

  const updateProfile = async (
    updatedFields: Partial<AdminUser> & { password?: string }
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await updateAdminProfileApi(updatedFields);
      if (res && res.success && res.user) {
        setUser((prev) => ({
          ...(prev || normalizeUser(res.user, res.user.email || '')),
          ...res.user,
        }));
        return { success: true };
      }
      return { success: false, error: res?.error || 'Failed to update profile' };
    } catch (err: any) {
      return { success: false, error: err.message || 'Failed to save profile changes' };
    }
  };

  return (
    <AdminAuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        setupInitialAdmin,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = (): AdminAuthContextType => {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
};

