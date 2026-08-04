import React, { createContext, useContext, useState, useEffect } from 'react';
import { AdminUser, AdminRole } from '../types/admin';
import { loginAdminApi, updateAdminProfileApi, removeAuthToken, setAuthToken, getAuthToken, getAdminMeApi } from '../services/api';

interface AdminAuthContextType {
  user: AdminUser | null;
  isAuthenticated: boolean;
  login: (
    email: string,
    password?: string,
    role?: AdminRole
  ) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  switchRole: (newRole: AdminRole) => void;
  updateProfile: (updatedFields: Partial<AdminUser> & { password?: string }) => Promise<{ success: boolean; error?: string }>;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = 'fskai_admin_user_session';

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AdminUser | null>(() => {
    try {
      const token = getAuthToken();
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      if (token && saved) {
        return JSON.parse(saved);
      }
    } catch {
      //
    }
    return null;
  });

  // Verify and refresh user info on mount if token exists
  useEffect(() => {
    const token = getAuthToken();
    if (token && !user) {
      getAdminMeApi()
        .then((res) => {
          if (res?.success && res?.user) {
            setUser(res.user);
          }
        })
        .catch(() => {
          // Keep existing or clean up
        });
    }
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      removeAuthToken();
    }
  }, [user]);

  const login = async (
    email: string,
    password?: string,
    role: AdminRole = 'Super Admin'
  ): Promise<{ success: boolean; error?: string }> => {
    if (!email || !email.trim()) {
      return { success: false, error: 'Email is required' };
    }
    if (!password || !password.trim()) {
      return { success: false, error: 'Password is required' };
    }

    try {
      const res = await loginAdminApi(email, password);
      if (res && res.success) {
        const loggedInUser: AdminUser = {
          id: res.user?.id || 'usr-1',
          name: res.user?.name || 'Hanshi Sunil Gavaskar',
          email: res.user?.email || email,
          role: role || (res.user?.role as AdminRole) || 'Super Admin',
          avatar:
            res.user?.avatar ||
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
          dojoBranch: res.user?.dojoBranch || 'Central Honbu Dojo, Chennai',
          phone: res.user?.phone || '+91 98400 12345',
          designation: res.user?.designation || 'Chief Administrator',
          bio: res.user?.bio || '',
          status: res.user?.status || 'active',
          lastLogin: new Date().toISOString(),
          createdAt: res.user?.createdAt || new Date().toISOString(),
        };
        if (res.token) {
          setAuthToken(res.token);
        }
        setUser(loggedInUser);
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(loggedInUser));
        return { success: true };
      } else {
        return { success: false, error: res.error || 'Invalid credentials' };
      }
    } catch (err: any) {
      return {
        success: false,
        error: err.message || 'Login failed. Please verify email and password.',
      };
    }
  };

  const logout = () => {
    setUser(null);
    removeAuthToken();
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  const switchRole = (newRole: AdminRole) => {
    if (user) {
      const updated = { ...user, role: newRole };
      setUser(updated);
    }
  };

  const updateProfile = async (
    updatedFields: Partial<AdminUser> & { password?: string }
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await updateAdminProfileApi(updatedFields);
      if (res && res.success && res.user) {
        const newUserState: AdminUser = {
          ...user,
          ...res.user,
        };
        setUser(newUserState);
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUserState));
        return { success: true };
      }
      return { success: false, error: res.error || 'Failed to update profile' };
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
        logout,
        switchRole,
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

