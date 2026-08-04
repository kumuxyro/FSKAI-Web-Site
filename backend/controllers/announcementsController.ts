import { Request, Response } from 'express';
import { dataStore } from '../store/jsonStore.js';

export const getAnnouncements = async (req: Request, res: Response) => {
  try {
    const { search, category, status, page, limit, sortBy, sortOrder } = req.query;
    const result = await dataStore.find('announcements.json', {
      search: search as string,
      category: category as string,
      status: status as string,
      page: page ? parseInt(page as string, 10) : 1,
      limit: limit ? parseInt(limit as string, 10) : 10,
      sortBy: (sortBy as string) || 'publishDate',
      sortOrder: (sortOrder as 'asc' | 'desc') || 'desc',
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
    const updated = await dataStore.update('announcements.json', id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Announcement not found.' });
    }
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
    const deleted = await dataStore.delete('announcements.json', id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Announcement not found.' });
    }
    return res.status(200).json({
      success: true,
      message: 'Announcement deleted successfully.',
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
