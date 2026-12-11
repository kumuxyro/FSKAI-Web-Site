import { Request, Response } from 'express';
import { dataStore } from '../store/jsonStore.js';
import { recordActivityLog } from '../utils/activityLogger.js';

export const getAnnouncements = async (req: Request, res: Response) => {
  try {
    const { search, category, status, page, limit, sortBy, sortOrder } = req.query;
    const result = await dataStore.find('announcements.json', {
      search: typeof search === 'string' ? search : undefined,
      category: typeof category === 'string' ? category : undefined,
      status: typeof status === 'string' ? status : undefined,
      page: page ? parseInt(String(page), 10) : 1,
      limit: limit ? parseInt(String(limit), 10) : 10,
      sortBy: typeof sortBy === 'string' ? sortBy : 'publishDate',
      sortOrder: sortOrder === 'asc' ? 'asc' : 'desc',
    });

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch announcements.',
    });
  }
};

export const getPublicAnnouncements = async (req: Request, res: Response) => {
  try {
    const { search, category, page, limit, sortBy, sortOrder } = req.query;
    const result = await dataStore.find('announcements.json', {
      search: typeof search === 'string' ? search : undefined,
      category: typeof category === 'string' ? category : undefined,
      excludeStatuses: ['draft', 'archived', 'unpublished'],
      page: page ? parseInt(String(page), 10) : 1,
      limit: Math.min(100, limit ? parseInt(String(limit), 10) : 50),
      sortBy: typeof sortBy === 'string' ? sortBy : 'publishDate',
      sortOrder: sortOrder === 'asc' ? 'asc' : 'desc',
    });

    const publishedOnly = (result.data || []).filter((item: any) => item.published !== false);

    return res.status(200).json({
      success: true,
      ...result,
      data: publishedOnly,
      total: publishedOnly.length,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: 'Failed to fetch public announcements.',
    });
  }
};

export const createAnnouncement = async (req: Request, res: Response) => {
  try {
    const { title, category, content, priority, status, author } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        success: false,
        error: 'Title and content are required.',
      });
    }

    const newAnnouncement = await dataStore.create('announcements.json', {
      title,
      category: category || 'General',
      content,
      priority: priority || 'medium',
      status: status || 'published',
      publishDate: new Date().toISOString().split('T')[0],
      author: author || 'Hanshi Sunil Gavaskar',
    });

    await recordActivityLog({
      actionType: 'Create Announcement',
      module: 'Announcements',
      description: `Created new announcement "${title}"`,
      affectedRecordId: newAnnouncement.id,
      newValue: newAnnouncement,
      req,
    });

    return res.status(201).json({
      success: true,
      message: 'Announcement created successfully.',
      data: newAnnouncement,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to create announcement.',
    });
  }
};

export const updateAnnouncement = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const oldAnno = await dataStore.findById<any>('announcements.json', id);
    const updated = await dataStore.update('announcements.json', id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Announcement not found.' });
    }

    await recordActivityLog({
      actionType: 'Edit Announcement',
      module: 'Announcements',
      description: `Updated announcement "${updated.title || oldAnno?.title || id}"`,
      affectedRecordId: id,
      oldValue: oldAnno,
      newValue: updated,
      req,
    });

    return res.status(200).json({
      success: true,
      message: 'Announcement updated successfully.',
      data: updated,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteAnnouncement = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const oldAnno = await dataStore.findById<any>('announcements.json', id);
    const deleted = await dataStore.delete('announcements.json', id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Announcement not found.' });
    }

    await recordActivityLog({
      actionType: 'Delete Announcement',
      module: 'Announcements',
      description: `Deleted announcement "${oldAnno?.title || id}"`,
      affectedRecordId: id,
      oldValue: oldAnno,
      req,
    });

    return res.status(200).json({
      success: true,
      message: 'Announcement deleted successfully.',
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
