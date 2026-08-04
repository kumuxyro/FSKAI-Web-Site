import { Request } from 'express';
import { ActivityLog } from '../models/ActivityLog.js';
import { isMongoConnected } from '../config/mongodb.js';
import { dataStore } from '../store/jsonStore.js';

export interface RecordLogOptions {
  adminName?: string;
  adminEmail?: string;
  adminRole?: string;
  adminAvatar?: string;
  actionType: string; // 'CREATE' | 'UPDATE' | 'DELETE' | 'LOGIN' | 'LOGOUT' | 'APPROVE' | 'REJECT' | 'EXPORT' | 'SETTINGS'
  module: string;     // 'Members' | 'Events' | 'Gallery' | 'Announcements' | 'Settings' | 'Profile' | 'Hero Banners' | 'CMS' | 'Programs' | 'Admins'
  description: string;
  affectedRecordId?: string;
  oldValue?: any;
  newValue?: any;
  req?: Request;
}

function parseUserAgent(ua?: string): { browser: string; os: string } {
  if (!ua) return { browser: 'Chrome / Modern Browser', os: 'Linux / Cloud Host' };

  let browser = 'Unknown Browser';
  let os = 'Unknown OS';

  if (ua.includes('Firefox/')) browser = 'Mozilla Firefox';
  else if (ua.includes('Edg/')) browser = 'Microsoft Edge';
  else if (ua.includes('Chrome/')) browser = 'Google Chrome';
  else if (ua.includes('Safari/')) browser = 'Apple Safari';
  else if (ua.includes('Postman')) browser = 'Postman API Client';

  if (ua.includes('Win')) os = 'Windows OS';
  else if (ua.includes('Mac')) os = 'macOS';
  else if (ua.includes('Linux')) os = 'Linux OS';
  else if (ua.includes('Android')) os = 'Android Mobile';
  else if (ua.includes('iPhone') || ua.includes('iPad')) os = 'iOS Device';

  return { browser, os };
}

export async function recordActivityLog(opts: RecordLogOptions) {
  try {
    const req = opts.req;
    const reqUser = (req as any)?.user;

    const adminName = opts.adminName || reqUser?.name || 'Hanshi Sunil Gavaskar';
    const adminEmail = opts.adminEmail || reqUser?.email || 'ck933244@gmail.com';
    const adminRole = opts.adminRole || reqUser?.role || 'Super Admin';
    const adminAvatar = opts.adminAvatar || reqUser?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop';

    const rawIp = req?.headers?.['x-forwarded-for'] || req?.socket?.remoteAddress || req?.ip || '127.0.0.1';
    const ipAddress = Array.isArray(rawIp) ? rawIp[0] : (typeof rawIp === 'string' ? rawIp.split(',')[0].trim() : '127.0.0.1');

    const uaString = req?.headers?.['user-agent'] as string | undefined;
    const { browser, os } = parseUserAgent(uaString);

    const logItem = {
      adminName,
      adminEmail,
      adminRole,
      adminAvatar,
      actionType: opts.actionType || 'UPDATE',
      module: opts.module || 'General',
      description: opts.description,
      affectedRecordId: opts.affectedRecordId || '',
      ipAddress,
      browser,
      os,
      oldValue: opts.oldValue !== undefined ? opts.oldValue : null,
      newValue: opts.newValue !== undefined ? opts.newValue : null,
      createdAt: new Date().toISOString(),
    };

    if (isMongoConnected()) {
      await (ActivityLog as any).create(logItem);
    } else {
      await dataStore.create('activity_logs.json', logItem);
    }
  } catch (err) {
    console.error('Failed to record activity log:', err);
  }
}
