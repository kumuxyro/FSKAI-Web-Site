import { Router } from 'express';
import { getMongoStatus } from '../config/mongodb.js';
import {
  getAcademyInfo,
  registerTrial,
  subscribeNewsletter,
} from '../controllers/academyController.js';

import {
  adminLogin,
  adminLogout,
  getAdminProfile,
  updateAdminProfile,
  getAllAdmins,
  createAdminUser,
  updateAdminUser,
  deleteAdminUser,
} from '../controllers/authController.js';
import { requireAdminAuth, requireRole } from '../middleware/auth.js';

import {
  getMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember,
} from '../controllers/membersController.js';

import {
  submitAdmissionApplication,
  streamAdminAdmissions,
  getAdmissions,
  getAdmissionStats,
  getAdmissionById,
  updateAdmission,
  deleteAdmission,
} from '../controllers/admissionsController.js';

import {
  getEvents,
  getPublicEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} from '../controllers/eventsController.js';

import {
  getGallery,
  getPublicGallery,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
} from '../controllers/galleryController.js';

import {
  getAnnouncements,
  getPublicAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} from '../controllers/announcementsController.js';

import {
  getContacts,
  createContact,
  updateContact,
  deleteContact,
} from '../controllers/contactsController.js';

import { uploadImage } from '../controllers/uploadController.js';
import {
  getPublicMedia,
  streamPublicMediaUpdates,
  serveMediaFile,
  getAdminMediaList,
  getAdminMediaStats,
  getAdminMediaSlots,
  getAdminMediaById,
  uploadAdminMedia,
  replaceAdminMediaFile,
  updateAdminMediaDetails,
  assignAdminMediaToSlot,
  unassignAdminMediaFromSlot,
  reorderAdminMedia,
  deleteAdminMedia,
  bulkDeleteAdminMedia,
  mediaUploadRateLimiter,
  handleMultipartArrayUpload,
  handleMultipartSingleUpload,
} from '../controllers/mediaController.js';
import { getDashboardStats } from '../controllers/statsController.js';
import {
  getAuditLogs,
  getAuditLogStats,
  deleteAuditLog,
  clearAuditLogs,
} from '../controllers/auditLogController.js';
import {
  getSiteSettings,
  getPublicSiteSettings,
  updateSiteSettings,
  getHeroBanners,
  getPublicHeroBanners,
  updateHeroBanners,
  getHomepageSections,
  getPublicHomepageSections,
  updateHomepageSections,
  getNavMenu,
  getPublicNavMenu,
  updateNavMenu,
  getSEOSettings,
  getPublicSEOSettings,
  updateSEOSettings,
  programsController,
  achievementsController,
  storiesController,
  instructorsController,
  locationsController,
  faqsController,
} from '../controllers/cmsController.js';

const router = Router();

// ==========================================
// PUBLIC API ROUTES (No private admin info or unpublished drafts)
// ==========================================
router.get('/health', (_req, res) => {
  const mongo = getMongoStatus();
  res.json({
    status: 'ok',
    system: 'FSKAI Karate Association Express Backend API',
    database: mongo.connected ? 'connected' : 'fallback',
    databaseReason: mongo.reason,
    timestamp: new Date().toISOString(),
  });
});

router.get('/academy', getPublicSiteSettings);
router.post('/admissions', submitAdmissionApplication);
router.post('/contact/trial', createMember);
router.post('/contact/inquiry', createContact);
router.post('/newsletter', subscribeNewsletter);

// Public read endpoints for website display
router.get('/public/events', getPublicEvents);
router.get('/public/gallery', getPublicGallery);
router.get('/public/announcements', getPublicAnnouncements);
router.get('/public/site-settings', getPublicSiteSettings);
router.get('/public/hero-banners', getPublicHeroBanners);
router.get('/public/homepage-sections', getPublicHomepageSections);
router.get('/public/nav-menu', getPublicNavMenu);
router.get('/public/seo', getPublicSEOSettings);
router.get('/public/programs', programsController.getPublicAll);
router.get('/public/achievements', achievementsController.getPublicAll);
router.get('/public/stories', storiesController.getPublicAll);
router.get('/public/instructors', instructorsController.getPublicAll);
router.get('/public/locations', locationsController.getPublicAll);
router.get('/public/faqs', faqsController.getPublicAll);
router.get('/public/media', getPublicMedia);
router.get('/public/media/stream', streamPublicMediaUpdates);
router.get('/media/file/:mediaId', serveMediaFile);

// ==========================================
// PRIVATE ADMIN AUTHENTICATION (Login only — no public registration/setup)
// ==========================================
router.post('/admin/login', adminLogin);

// ==========================================
// PROTECTED ADMIN CMS REST ROUTES (JWT + RBAC)
// ==========================================
router.use('/admin', requireAdminAuth);

// Own Session & Profile
router.post('/admin/logout', adminLogout);
router.get('/admin/me', getAdminProfile);
router.put('/admin/profile', updateAdminProfile);

// Multiple Admin Management (Super Admin only)
router.get('/admin/users', requireRole('Super Admin'), getAllAdmins);
router.post('/admin/users', requireRole('Super Admin'), createAdminUser);
router.put('/admin/users/:id', requireRole('Super Admin'), updateAdminUser);
router.delete('/admin/users/:id', requireRole('Super Admin'), deleteAdminUser);

// Admin Dashboard Overview Stats (All authenticated admins)
router.get('/admin/stats', getDashboardStats);

// Site Settings & Global Configuration
router.get('/admin/academy', getSiteSettings);
router.put('/admin/academy', requireRole('Super Admin', 'Content Editor'), updateSiteSettings);
router.get('/admin/hero-banners', getHeroBanners);
router.put('/admin/hero-banners', requireRole('Super Admin', 'Content Editor'), updateHeroBanners);
router.get('/admin/homepage-sections', getHomepageSections);
router.put('/admin/homepage-sections', requireRole('Super Admin', 'Content Editor'), updateHomepageSections);
router.get('/admin/nav-menu', getNavMenu);
router.put('/admin/nav-menu', requireRole('Super Admin', 'Content Editor'), updateNavMenu);
router.get('/admin/seo', getSEOSettings);
router.put('/admin/seo', requireRole('Super Admin', 'Content Editor'), updateSEOSettings);

// Admission Applications (Private Admin Only)
router.get('/admin/admissions/stream', requireRole('Super Admin', 'Event Manager', 'Content Editor'), streamAdminAdmissions);
router.get('/admin/admissions/stats', requireRole('Super Admin', 'Event Manager', 'Content Editor'), getAdmissionStats);
router.get('/admin/admissions', requireRole('Super Admin', 'Event Manager', 'Content Editor'), getAdmissions);
router.get('/admin/admissions/:id', requireRole('Super Admin', 'Event Manager', 'Content Editor'), getAdmissionById);
router.patch('/admin/admissions/:id', requireRole('Super Admin', 'Event Manager'), updateAdmission);
router.put('/admin/admissions/:id', requireRole('Super Admin', 'Event Manager'), updateAdmission);
router.delete('/admin/admissions/:id', requireRole('Super Admin'), deleteAdmission);

// Members & Applications
router.get('/admin/members', requireRole('Super Admin', 'Event Manager', 'Content Editor'), getMembers);
router.get('/admin/members/:id', requireRole('Super Admin', 'Event Manager', 'Content Editor'), getMemberById);
router.post('/admin/members', requireRole('Super Admin', 'Event Manager'), createMember);
router.put('/admin/members/:id', requireRole('Super Admin', 'Event Manager'), updateMember);
router.delete('/admin/members/:id', requireRole('Super Admin'), deleteMember);

// Events & Tournaments
router.get('/admin/events', getEvents);
router.get('/admin/events/:id', getEventById);
router.post('/admin/events', requireRole('Super Admin', 'Event Manager', 'Content Editor'), createEvent);
router.put('/admin/events/:id', requireRole('Super Admin', 'Event Manager', 'Content Editor'), updateEvent);
router.delete('/admin/events/:id', requireRole('Super Admin', 'Event Manager', 'Content Editor'), deleteEvent);

// Gallery & Media
router.get('/admin/gallery', getGallery);
router.post('/admin/gallery', requireRole('Super Admin', 'Content Editor'), createGalleryItem);
router.put('/admin/gallery/:id', requireRole('Super Admin', 'Content Editor'), updateGalleryItem);
router.delete('/admin/gallery/:id', requireRole('Super Admin', 'Content Editor'), deleteGalleryItem);

// Announcements
router.get('/admin/announcements', getAnnouncements);
router.post('/admin/announcements', requireRole('Super Admin', 'Content Editor', 'Event Manager'), createAnnouncement);
router.put('/admin/announcements/:id', requireRole('Super Admin', 'Content Editor', 'Event Manager'), updateAnnouncement);
router.delete('/admin/announcements/:id', requireRole('Super Admin', 'Content Editor', 'Event Manager'), deleteAnnouncement);

// Contacts & Inquiries
router.get('/admin/contacts', requireRole('Super Admin', 'Event Manager', 'Content Editor'), getContacts);
router.post('/admin/contacts', requireRole('Super Admin', 'Event Manager'), createContact);
router.put('/admin/contacts/:id', requireRole('Super Admin', 'Event Manager'), updateContact);
router.delete('/admin/contacts/:id', requireRole('Super Admin'), deleteContact);

// Programs
router.get('/admin/programs', programsController.getAll);
router.post('/admin/programs', requireRole('Super Admin', 'Content Editor'), programsController.create);
router.put('/admin/programs/:id', requireRole('Super Admin', 'Content Editor'), programsController.update);
router.delete('/admin/programs/:id', requireRole('Super Admin', 'Content Editor'), programsController.delete);

// Achievements
router.get('/admin/achievements', achievementsController.getAll);
router.post('/admin/achievements', requireRole('Super Admin', 'Content Editor'), achievementsController.create);
router.put('/admin/achievements/:id', requireRole('Super Admin', 'Content Editor'), achievementsController.update);
router.delete('/admin/achievements/:id', requireRole('Super Admin', 'Content Editor'), achievementsController.delete);

// Student Stories
router.get('/admin/stories', storiesController.getAll);
router.post('/admin/stories', requireRole('Super Admin', 'Content Editor'), storiesController.create);
router.put('/admin/stories/:id', requireRole('Super Admin', 'Content Editor'), storiesController.update);
router.delete('/admin/stories/:id', requireRole('Super Admin', 'Content Editor'), storiesController.delete);

// Instructors
router.get('/admin/instructors', instructorsController.getAll);
router.post('/admin/instructors', requireRole('Super Admin', 'Content Editor'), instructorsController.create);
router.put('/admin/instructors/:id', requireRole('Super Admin', 'Content Editor'), instructorsController.update);
router.delete('/admin/instructors/:id', requireRole('Super Admin', 'Content Editor'), instructorsController.delete);

// Locations
router.get('/admin/locations', locationsController.getAll);
router.post('/admin/locations', requireRole('Super Admin', 'Content Editor'), locationsController.create);
router.put('/admin/locations/:id', requireRole('Super Admin', 'Content Editor'), locationsController.update);
router.delete('/admin/locations/:id', requireRole('Super Admin', 'Content Editor'), locationsController.delete);

// FAQs
router.get('/admin/faqs', faqsController.getAll);
router.post('/admin/faqs', requireRole('Super Admin', 'Content Editor'), faqsController.create);
router.put('/admin/faqs/:id', requireRole('Super Admin', 'Content Editor'), faqsController.update);
router.delete('/admin/faqs/:id', requireRole('Super Admin', 'Content Editor'), faqsController.delete);

// File Image Upload (Legacy base64 uploader backed by MediaAsset & cloud storage)
router.post(
  '/admin/upload',
  requireRole('Super Admin', 'Content Editor', 'Event Manager'),
  mediaUploadRateLimiter,
  uploadImage
);

// Centralized Real-Time Media Management System (Private Admin Only)
router.get('/admin/media/stats', getAdminMediaStats);
router.get('/admin/media/slots', getAdminMediaSlots);
router.get('/admin/media', getAdminMediaList);
router.get('/admin/media/:id', getAdminMediaById);
router.post(
  '/admin/media/upload',
  requireRole('Super Admin', 'Content Editor', 'Event Manager'),
  mediaUploadRateLimiter,
  handleMultipartArrayUpload,
  uploadAdminMedia
);
router.post(
  '/admin/media/:id/replace',
  requireRole('Super Admin', 'Content Editor'),
  mediaUploadRateLimiter,
  handleMultipartSingleUpload,
  replaceAdminMediaFile
);
router.put(
  '/admin/media/reorder',
  requireRole('Super Admin', 'Content Editor'),
  reorderAdminMedia
);
router.post(
  '/admin/media/assign',
  requireRole('Super Admin', 'Content Editor'),
  assignAdminMediaToSlot
);
router.delete(
  '/admin/media/assign',
  requireRole('Super Admin', 'Content Editor'),
  unassignAdminMediaFromSlot
);
router.post(
  '/admin/media/bulk-delete',
  requireRole('Super Admin', 'Content Editor'),
  bulkDeleteAdminMedia
);
router.put(
  '/admin/media/:id',
  requireRole('Super Admin', 'Content Editor'),
  updateAdminMediaDetails
);
router.delete(
  '/admin/media/:id',
  requireRole('Super Admin', 'Content Editor'),
  deleteAdminMedia
);

// Activity / Audit Logs (All admins can view; only Super Admin can delete/clear)
router.get('/admin/logs', getAuditLogs);
router.get('/admin/logs/stats', getAuditLogStats);
router.delete('/admin/logs/:id', requireRole('Super Admin'), deleteAuditLog);
router.delete('/admin/logs', requireRole('Super Admin'), clearAuditLogs);

export default router;
