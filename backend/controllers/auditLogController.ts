import { Request, Response } from 'express';
import { ActivityLog } from '../models/ActivityLog.js';
import { isMongoConnected } from '../config/mongodb.js';
import { dataStore } from '../store/jsonStore.js';

export const getAuditLogs = async (req: Request, res: Response) => {
  try {
    const {
      search,
      admin,
      role,
      module,
      actionType,
      startDate,
      endDate,
      page = '1',
      limit = '15',
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = req.query;

    const pageNum = parseInt(page as string, 10) || 1;
    const limitNum = parseInt(limit as string, 10) || 15;

    if (isMongoConnected()) {
      const queryObj: any = {};

      if (admin && admin !== 'all') {
        queryObj.$or = [
          { adminEmail: { $regex: admin as string, $options: 'i' } },
          { adminName: { $regex: admin as string, $options: 'i' } },
        ];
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
        if (startDate) queryObj.createdAt.$gte = new Date(startDate as string);
        if (endDate) queryObj.createdAt.$lte = new Date(endDate as string);
      }

      if (search && (search as string).trim() !== '') {
        const sRegex = new RegExp((search as string).trim(), 'i');
        queryObj.$or = [
          { adminName: sRegex },
          { adminEmail: sRegex },
          { module: sRegex },
          { actionType: sRegex },
          { description: sRegex },
        ];
      }

      const sortObj: any = {};
      sortObj[sortBy as string] = sortOrder === 'asc' ? 1 : -1;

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
      search: search as string,
      status: 'all',
      page: pageNum,
      limit: limitNum,
      sortBy: sortBy as string,
      sortOrder: sortOrder as 'asc' | 'desc',
    });

    let filtered = result.data;
    if (admin && admin !== 'all') {
      filtered = filtered.filter(
        (i: any) =>
          i.adminEmail?.toLowerCase().includes((admin as string).toLowerCase()) ||
          i.adminName?.toLowerCase().includes((admin as string).toLowerCase())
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

    return res.status(200).json({
      success: true,
      data: filtered,
      total: result.total,
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages,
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

    if (currentUser?.role !== 'Super Admin') {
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

    if (currentUser?.role !== 'Super Admin') {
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
