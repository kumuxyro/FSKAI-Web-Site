import { Request, Response } from 'express';
import { dataStore } from '../store/jsonStore.js';
import { recordActivityLog } from '../utils/activityLogger.js';

export const getGallery = async (req: Request, res: Response) => {
  try {
    const { search, category, page, limit, sortBy, sortOrder } = req.query;
    const result = await dataStore.find('gallery.json', {
      search: typeof search === 'string' ? search : undefined,
      category: typeof category === 'string' ? category : undefined,
      page: page ? parseInt(String(page), 10) : 1,
      limit: limit ? parseInt(String(limit), 10) : 12,
      sortBy: typeof sortBy === 'string' ? sortBy : 'uploadedAt',
      sortOrder: sortOrder === 'asc' ? 'asc' : 'desc',
    });

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch gallery.',
    });
  }
};

export const getPublicGallery = async (req: Request, res: Response) => {
  try {
    const { search, category, page, limit, sortBy, sortOrder } = req.query;
    const result = await dataStore.find('gallery.json', {
      search: typeof search === 'string' ? search : undefined,
      category: typeof category === 'string' ? category : undefined,
      excludeStatuses: ['draft', 'archived', 'unpublished'],
      page: page ? parseInt(String(page), 10) : 1,
      limit: Math.min(100, limit ? parseInt(String(limit), 10) : 50),
      sortBy: typeof sortBy === 'string' ? sortBy : 'uploadedAt',
      sortOrder: sortOrder === 'asc' ? 'asc' : 'desc',
    });

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: 'Failed to fetch public gallery.',
    });
  }
};

export const createGalleryItem = async (req: Request, res: Response) => {
  try {
    const { title, category, imageUrl, caption, photographer, featured } = req.body;

    if (!title || !imageUrl) {
      return res.status(400).json({
        success: false,
        error: 'Title and Image URL are required.',
      });
    }

    const newItem = await dataStore.create('gallery.json', {
      title,
      category: category || 'Dojo Life',
      imageUrl,
      caption: caption || '',
      photographer: photographer || 'FSKAI Official',
      featured: Boolean(featured),
      uploadedAt: new Date().toISOString().split('T')[0],
    });

    await recordActivityLog({
      actionType: 'Upload Gallery Image',
      module: 'Gallery',
      description: `Uploaded new gallery photo "${title}" (${category || 'Dojo Life'})`,
      affectedRecordId: newItem.id,
      newValue: newItem,
      req,
    });

    return res.status(201).json({
      success: true,
      message: 'Gallery item added successfully.',
      data: newItem,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to create gallery item.',
    });
  }
};

export const updateGalleryItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const oldItem = await dataStore.findById<any>('gallery.json', id);
    const updated = await dataStore.update('gallery.json', id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Gallery item not found.' });
    }

    await recordActivityLog({
      actionType: 'UPDATE',
      module: 'Gallery',
      description: `Updated gallery image details for "${updated.title || oldItem?.title || id}"`,
      affectedRecordId: id,
      oldValue: oldItem,
      newValue: updated,
      req,
    });

    return res.status(200).json({
      success: true,
      message: 'Gallery item updated successfully.',
      data: updated,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteGalleryItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const oldItem = await dataStore.findById<any>('gallery.json', id);
    const deleted = await dataStore.delete('gallery.json', id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Gallery item not found.' });
    }

    await recordActivityLog({
      actionType: 'Delete Gallery Image',
      module: 'Gallery',
      description: `Deleted gallery photo "${oldItem?.title || id}"`,
      affectedRecordId: id,
      oldValue: oldItem,
      req,
    });

    return res.status(200).json({
      success: true,
      message: 'Gallery item deleted successfully.',
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
