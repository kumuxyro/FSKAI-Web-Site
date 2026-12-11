import { Request, Response } from 'express';
import { ActivityLog } from '../models/ActivityLog.js';
import { isMongoConnected } from '../config/mongodb.js';
import { dataStore } from '../store/jsonStore.js';
import { isSuperAdminRole } from '../middleware/auth.js';

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const ALLOWED_LOG_SORT_FIELDS = new Set(['createdAt', 'adminName', 'adminRole', 'module', 'actionType']);

export const getAuditLogs = async (req: Request, res: Response) => {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search.trim().slice(0, 120) : '';
    const admin = typeof req.query.admin === 'string' ? req.query.admin.trim().slice(0, 120) : '';
    const role = typeof req.query.role === 'string' ? req.query.role.trim() : '';
    const module = typeof req.query.module === 'string' ? req.query.module.trim() : '';
    const actionType = typeof req.query.actionType === 'string' ? req.query.actionType.trim() : '';
    const startDate = typeof req.query.startDate === 'string' ? req.query.startDate : '';
    const endDate = typeof req.query.endDate === 'string' ? req.query.endDate : '';
    const pageNum = Math.max(1, parseInt(String(req.query.page || '1'), 10) || 1);
    const limitNum = Math.min(200, Math.max(1, parseInt(String(req.query.limit || '15'), 10) || 15));
    const sortByRaw = typeof req.query.sortBy === 'string' ? req.query.sortBy : 'createdAt';
    const sortBy = ALLOWED_LOG_SORT_FIELDS.has(sortByRaw) ? sortByRaw : 'createdAt';
    const sortOrder = req.query.sortOrder === 'asc' ? 'asc' : 'desc';

    if (isMongoConnected()) {
      const andClauses: any[] = [];
      const queryObj: any = {};

      if (admin && admin !== 'all') {
        const safeAdmin = escapeRegex(admin);
        andClauses.push({
          $or: [
            { adminEmail: { $regex: safeAdmin, $options: 'i' } },
            { adminName: { $regex: safeAdmin, $options: 'i' } },
          ],
        });
      }

      if (role && role !== 'all') {
        queryObj.adminRole = role;
      }

      if (module && module !== 'all') {
        queryObj.module = module;
      }

      if (actionType && actionType !== 'all') {
        queryObj.actionType = actionType;
      }

      if (startDate || endDate) {
        queryObj.createdAt = {};
        if (startDate) {
          const parsedStart = new Date(startDate);
          if (!isNaN(parsedStart.getTime())) queryObj.createdAt.$gte = parsedStart;
        }
        if (endDate) {
          const parsedEnd = new Date(endDate);
          if (!isNaN(parsedEnd.getTime())) queryObj.createdAt.$lte = parsedEnd;
        }
        if (Object.keys(queryObj.createdAt).length === 0) delete queryObj.createdAt;
      }

      if (search !== '') {
        const sRegex = new RegExp(escapeRegex(search), 'i');
        andClauses.push({
          $or: [
            { adminName: sRegex },
            { adminEmail: sRegex },
            { module: sRegex },
            { actionType: sRegex },
            { description: sRegex },
          ],
        });
      }

      if (andClauses.length > 0) {
        queryObj.$and = andClauses;
      }

      const sortObj: any = {};
      sortObj[sortBy] = sortOrder === 'asc' ? 1 : -1;

      const total = await (ActivityLog as any).countDocuments(queryObj);
      const logs = await (ActivityLog as any)
        .find(queryObj)
        .sort(sortObj)
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum);

      return res.status(200).json({
        success: true,
        data: logs.map((l: any) => (l.toJSON ? l.toJSON() : l)),
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum) || 1,
      });
    }

    // JSON Store fallback
    const result = await dataStore.find('activity_logs.json', {
      search,
      status: 'all',
      page: 1,
      limit: 10000,
      sortBy,
      sortOrder,
    });

    let filtered = result.data;
    if (admin && admin !== 'all') {
      const adminLower = admin.toLowerCase();
      filtered = filtered.filter(
        (i: any) =>
          i.adminEmail?.toLowerCase().includes(adminLower) ||
          i.adminName?.toLowerCase().includes(adminLower)
      );
    }
    if (role && role !== 'all') {
      filtered = filtered.filter((i: any) => i.adminRole === role);
    }
    if (module && module !== 'all') {
      filtered = filtered.filter((i: any) => i.module === module);
    }
    if (actionType && actionType !== 'all') {
      filtered = filtered.filter((i: any) => i.actionType === actionType);
    }
    if (startDate) {
      const sTime = new Date(startDate).getTime();
      if (!isNaN(sTime)) {
        filtered = filtered.filter((i: any) => new Date(i.createdAt).getTime() >= sTime);
      }
    }
    if (endDate) {
      const eTime = new Date(endDate).getTime();
      if (!isNaN(eTime)) {
        filtered = filtered.filter((i: any) => new Date(i.createdAt).getTime() <= eTime);
      }
    }

    const total = filtered.length;
    const totalPages = Math.ceil(total / limitNum) || 1;
    const startIdx = (pageNum - 1) * limitNum;
    const paged = filtered.slice(startIdx, startIdx + limitNum);

    return res.status(200).json({
      success: true,
      data: paged,
      total,
      page: pageNum,
      limit: limitNum,
      totalPages,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch activity logs',
    });
  }
};

export const getAuditLogStats = async (req: Request, res: Response) => {
  try {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const startOfMonth = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    if (isMongoConnected()) {
      const today = await (ActivityLog as any).countDocuments({ createdAt: { $gte: startOfToday } });
      const thisWeek = await (ActivityLog as any).countDocuments({ createdAt: { $gte: startOfWeek } });
      const thisMonth = await (ActivityLog as any).countDocuments({ createdAt: { $gte: startOfMonth } });
      const total = await (ActivityLog as any).countDocuments({});

      return res.status(200).json({
        success: true,
        stats: { today, thisWeek, thisMonth, total },
      });
    }

    const allLogs = await dataStore.find('activity_logs.json', { limit: 10000 });
    const items = allLogs.data || [];

    const today = items.filter((i: any) => new Date(i.createdAt) >= startOfToday).length;
    const thisWeek = items.filter((i: any) => new Date(i.createdAt) >= startOfWeek).length;
    const thisMonth = items.filter((i: any) => new Date(i.createdAt) >= startOfMonth).length;

    return res.status(200).json({
      success: true,
      stats: { today, thisWeek, thisMonth, total: items.length },
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteAuditLog = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const currentUser = (req as any).user;

    if (!isSuperAdminRole(currentUser?.role)) {
      return res.status(403).json({ success: false, error: 'Only Super Admins can delete audit logs' });
    }

    if (isMongoConnected()) {
      await (ActivityLog as any).findByIdAndDelete(id);
    } else {
      await dataStore.delete('activity_logs.json', id);
    }

    return res.status(200).json({ success: true, message: 'Log entry deleted successfully' });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const clearAuditLogs = async (req: Request, res: Response) => {
  try {
    const currentUser = (req as any).user;

    if (!isSuperAdminRole(currentUser?.role)) {
      return res.status(403).json({ success: false, error: 'Only Super Admins can clear audit logs' });
    }

    if (isMongoConnected()) {
      await (ActivityLog as any).deleteMany({});
    } else {
      await dataStore.saveSingleData('activity_logs.json', []);
    }

    return res.status(200).json({ success: true, message: 'All activity logs cleared successfully' });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
