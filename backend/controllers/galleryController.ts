import { Request, Response } from 'express';
import { dataStore } from '../store/jsonStore.js';

export const getGallery = async (req: Request, res: Response) => {
  try {
    const { search, category, page, limit, sortBy, sortOrder } = req.query;
    const result = await dataStore.find('gallery.json', {
      search: search as string,
      category: category as string,
      page: page ? parseInt(page as string, 10) : 1,
      limit: limit ? parseInt(limit as string, 10) : 12,
      sortBy: (sortBy as string) || 'uploadedAt',
      sortOrder: (sortOrder as 'asc' | 'desc') || 'desc',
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
    const updated = await dataStore.update('gallery.json', id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Gallery item not found.' });
    }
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
    const deleted = await dataStore.delete('gallery.json', id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Gallery item not found.' });
    }
    return res.status(200).json({
      success: true,
      message: 'Gallery item deleted successfully.',
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
