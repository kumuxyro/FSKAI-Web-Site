import { Request, Response } from 'express';
import { dataStore } from '../store/jsonStore.js';
import { recordActivityLog } from '../utils/activityLogger.js';

const INITIAL_SITE_SETTINGS = {
  associationName: 'Funakoshi Shotokan Karate Association International (FSKAI)',
  chiefInstructor: 'Hanshi Sunil Gavaskar (8th Dan Black Belt)',
  contactPhone: '+91 98400 12345',
  contactEmail: 'info@fskai.org',
  mainAddress: 'FSKAI Central Honbu Dojo, Anna Nagar West, Chennai, TN 600040',
  facebookUrl: 'https://facebook.com/fskai',
  instagramUrl: 'https://instagram.com/fskai_karate',
  youtubeUrl: 'https://youtube.com/fskai_official',
  copyrightText: '© 2026 Funakoshi Shotokan Karate Association International. All Rights Reserved.',
};

// ==========================================
// SITE SETTINGS / ACADEMY INFO
// ==========================================
export const getSiteSettings = async (req: Request, res: Response) => {
  try {
    const settings = await dataStore.getSingleData('academy', INITIAL_SITE_SETTINGS);
    res.json({ success: true, data: settings });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const updateSiteSettings = async (req: Request, res: Response) => {
  try {
    const updated = await dataStore.saveSingleData('academy', req.body);
    await recordActivityLog({
      actionType: 'Change Website Settings',
      module: 'Site Settings',
      description: 'Updated global site settings (Website Logo, Contact Info, Social Links, Footer)',
      newValue: updated,
      req,
    });
    res.json({ success: true, message: 'Changes Saved Successfully', data: updated });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message || 'Failed to save site settings' });
  }
};

// ==========================================
// HERO BANNERS
// ==========================================
export const getHeroBanners = async (req: Request, res: Response) => {
  try {
    const banners = await dataStore.getSingleData('hero_banners', []);
    res.json({ success: true, data: banners });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const updateHeroBanners = async (req: Request, res: Response) => {
  try {
    const updated = await dataStore.saveSingleData('hero_banners', req.body);
    await recordActivityLog({
      actionType: 'Update Hero Banner',
      module: 'Hero Banners',
      description: 'Updated homepage hero banner slides and headings',
      newValue: updated,
      req,
    });
    res.json({ success: true, message: 'Changes Saved Successfully', data: updated });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message || 'Failed to save hero banners' });
  }
};

// ==========================================
// HOMEPAGE SECTIONS
// ==========================================
export const getHomepageSections = async (req: Request, res: Response) => {
  try {
    const sections = await dataStore.getSingleData('homepage_sections', []);
    res.json({ success: true, data: sections });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const updateHomepageSections = async (req: Request, res: Response) => {
  try {
    const updated = await dataStore.saveSingleData('homepage_sections', req.body);
    await recordActivityLog({
      actionType: 'Update Sensei Information',
      module: 'CMS Content',
      description: 'Updated homepage sections (Sensei bio, About FSKAI, Belt Progression, Championships)',
      newValue: updated,
      req,
    });
    res.json({ success: true, message: 'Changes Saved Successfully', data: updated });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message || 'Failed to save homepage sections' });
  }
};

// ==========================================
// NAVIGATION MENU
// ==========================================
export const getNavMenu = async (req: Request, res: Response) => {
  try {
    const nav = await dataStore.getSingleData('nav_menu', []);
    res.json({ success: true, data: nav });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const updateNavMenu = async (req: Request, res: Response) => {
  try {
    const updated = await dataStore.saveSingleData('nav_menu', req.body);
    res.json({ success: true, message: 'Changes Saved Successfully', data: updated });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message || 'Failed to save navigation menu' });
  }
};

// ==========================================
// SEO SETTINGS
// ==========================================
export const getSEOSettings = async (req: Request, res: Response) => {
  try {
    const seo = await dataStore.getSingleData('seo', {});
    res.json({ success: true, data: seo });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const updateSEOSettings = async (req: Request, res: Response) => {
  try {
    const updated = await dataStore.saveSingleData('seo', req.body);
    res.json({ success: true, message: 'Changes Saved Successfully', data: updated });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message || 'Failed to save SEO settings' });
  }
};

// ==========================================
// GENERIC COLLECTION HELPER
// ==========================================
const createCollectionHandlers = (collectionName: string) => {
  return {
    getAll: async (req: Request, res: Response) => {
      try {
        const result = await dataStore.find(collectionName, {
          search: req.query.search as string,
          status: req.query.status as string,
          category: req.query.category as string,
          page: req.query.page ? parseInt(req.query.page as string, 10) : 1,
          limit: req.query.limit ? parseInt(req.query.limit as string, 10) : 100,
        });
        res.json({ success: true, ...result });
      } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
      }
    },
    create: async (req: Request, res: Response) => {
      try {
        const created = await dataStore.create(collectionName, req.body);
        await recordActivityLog({
          actionType: 'CREATE',
          module: collectionName.charAt(0).toUpperCase() + collectionName.slice(1),
          description: `Created new ${collectionName.slice(0, -1)} item "${created.title || created.name || created.id}"`,
          affectedRecordId: created.id,
          newValue: created,
          req,
        });
        res.json({ success: true, message: 'Changes Saved Successfully', data: created });
      } catch (error: any) {
        res.status(500).json({ success: false, error: error.message || `Failed to create item in ${collectionName}` });
      }
    },
    update: async (req: Request, res: Response) => {
      try {
        const oldItem = await dataStore.findById<any>(collectionName, req.params.id);
        const updated = await dataStore.update(collectionName, req.params.id, req.body);
        if (!updated) {
          return res.status(404).json({ success: false, error: 'Item not found' });
        }
        await recordActivityLog({
          actionType: 'UPDATE',
          module: collectionName.charAt(0).toUpperCase() + collectionName.slice(1),
          description: `Updated ${collectionName.slice(0, -1)} item "${updated.title || updated.name || req.params.id}"`,
          affectedRecordId: req.params.id,
          oldValue: oldItem,
          newValue: updated,
          req,
        });
        res.json({ success: true, message: 'Changes Saved Successfully', data: updated });
      } catch (error: any) {
        res.status(500).json({ success: false, error: error.message || `Failed to update item in ${collectionName}` });
      }
    },
    delete: async (req: Request, res: Response) => {
      try {
        const oldItem = await dataStore.findById<any>(collectionName, req.params.id);
        const deleted = await dataStore.delete(collectionName, req.params.id);
        if (!deleted) {
          return res.status(404).json({ success: false, error: 'Item not found' });
        }
        await recordActivityLog({
          actionType: 'DELETE',
          module: collectionName.charAt(0).toUpperCase() + collectionName.slice(1),
          description: `Deleted ${collectionName.slice(0, -1)} item "${oldItem?.title || oldItem?.name || req.params.id}"`,
          affectedRecordId: req.params.id,
          oldValue: oldItem,
          req,
        });
        res.json({ success: true, message: 'Item Deleted Successfully' });
      } catch (error: any) {
        res.status(500).json({ success: false, error: error.message || `Failed to delete item from ${collectionName}` });
      }
    },
  };
};

export const programsController = createCollectionHandlers('programs');
export const achievementsController = createCollectionHandlers('achievements');
export const storiesController = createCollectionHandlers('stories');
export const instructorsController = createCollectionHandlers('instructors');
export const locationsController = createCollectionHandlers('locations');
export const faqsController = createCollectionHandlers('faqs');
