import { Router } from 'express';
import {
  getAcademyInfo,
  registerTrial,
  subscribeNewsletter,
} from '../controllers/academyController.js';

import {
  adminLogin,
  getAdminProfile,
  updateAdminProfile,
  getAllAdmins,
  createAdminUser,
  updateAdminUser,
  deleteAdminUser,
} from '../controllers/authController.js';
import { requireAdminAuth } from '../middleware/auth.js';

import {
  getMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember,
} from '../controllers/membersController.js';

import {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} from '../controllers/eventsController.js';

import {
  getGallery,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
} from '../controllers/galleryController.js';

import {
  getAnnouncements,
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
import { getDashboardStats } from '../controllers/statsController.js';
import {
  getAuditLogs,
  getAuditLogStats,
  deleteAuditLog,
  clearAuditLogs,
} from '../controllers/auditLogController.js';
import {
  getSiteSettings,
  updateSiteSettings,
  getHeroBanners,
  updateHeroBanners,
  getHomepageSections,
  updateHomepageSections,
  getNavMenu,
  updateNavMenu,
  getSEOSettings,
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
// PUBLIC API ROUTES
// ==========================================
router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    system: 'FSKAI Karate Association Express Backend API',
    timestamp: new Date().toISOString(),
  });
});

router.get('/academy', getSiteSettings);
router.post('/contact/trial', createMember);
router.post('/contact/inquiry', createContact);
router.post('/newsletter', subscribeNewsletter);

// Public read endpoints for website display
router.get('/public/events', getEvents);
router.get('/public/gallery', getGallery);
router.get('/public/announcements', getAnnouncements);
router.get('/public/site-settings', getSiteSettings);
router.get('/public/hero-banners', getHeroBanners);
router.get('/public/homepage-sections', getHomepageSections);
router.get('/public/nav-menu', getNavMenu);
router.get('/public/seo', getSEOSettings);
router.get('/public/programs', programsController.getAll);
router.get('/public/achievements', achievementsController.getAll);
router.get('/public/stories', storiesController.getAll);
router.get('/public/instructors', instructorsController.getAll);
router.get('/public/locations', locationsController.getAll);
router.get('/public/faqs', faqsController.getAll);

// ==========================================
// ADMIN AUTHENTICATION & PROFILE
// ==========================================
router.post('/admin/login', adminLogin);
router.get('/admin/me', requireAdminAuth, getAdminProfile);
router.put('/admin/profile', requireAdminAuth, updateAdminProfile);

// Multiple Admin Management
router.get('/admin/users', requireAdminAuth, getAllAdmins);
router.post('/admin/users', requireAdminAuth, createAdminUser);
router.put('/admin/users/:id', requireAdminAuth, updateAdminUser);
router.delete('/admin/users/:id', requireAdminAuth, deleteAdminUser);

// ==========================================
// PROTECTED ADMIN CMS REST ROUTES
// ==========================================
router.use('/admin', requireAdminAuth);

// Admin Dashboard Overview Stats
router.get('/admin/stats', getDashboardStats);

// Site Settings & Configuration
router.get('/admin/academy', getSiteSettings);
router.put('/admin/academy', updateSiteSettings);
router.get('/admin/hero-banners', getHeroBanners);
router.put('/admin/hero-banners', updateHeroBanners);
router.get('/admin/homepage-sections', getHomepageSections);
router.put('/admin/homepage-sections', updateHomepageSections);
router.get('/admin/nav-menu', getNavMenu);
router.put('/admin/nav-menu', updateNavMenu);
router.get('/admin/seo', getSEOSettings);
router.put('/admin/seo', updateSEOSettings);

// Members & Applications
router.get('/admin/members', getMembers);
router.get('/admin/members/:id', getMemberById);
router.post('/admin/members', createMember);
router.put('/admin/members/:id', updateMember);
router.delete('/admin/members/:id', deleteMember);

// Events & Tournaments
router.get('/admin/events', getEvents);
router.get('/admin/events/:id', getEventById);
router.post('/admin/events', createEvent);
router.put('/admin/events/:id', updateEvent);
router.delete('/admin/events/:id', deleteEvent);

// Gallery & Media
router.get('/admin/gallery', getGallery);
router.post('/admin/gallery', createGalleryItem);
router.put('/admin/gallery/:id', updateGalleryItem);
router.delete('/admin/gallery/:id', deleteGalleryItem);

// Announcements
router.get('/admin/announcements', getAnnouncements);
router.post('/admin/announcements', createAnnouncement);
router.put('/admin/announcements/:id', updateAnnouncement);
router.delete('/admin/announcements/:id', deleteAnnouncement);

// Contacts & Inquiries
router.get('/admin/contacts', getContacts);
router.post('/admin/contacts', createContact);
router.put('/admin/contacts/:id', updateContact);
router.delete('/admin/contacts/:id', deleteContact);

// Programs
router.get('/admin/programs', programsController.getAll);
router.post('/admin/programs', programsController.create);
router.put('/admin/programs/:id', programsController.update);
router.delete('/admin/programs/:id', programsController.delete);

// Achievements
router.get('/admin/achievements', achievementsController.getAll);
router.post('/admin/achievements', achievementsController.create);
router.put('/admin/achievements/:id', achievementsController.update);
router.delete('/admin/achievements/:id', achievementsController.delete);

// Student Stories
router.get('/admin/stories', storiesController.getAll);
router.post('/admin/stories', storiesController.create);
router.put('/admin/stories/:id', storiesController.update);
router.delete('/admin/stories/:id', storiesController.delete);

// Instructors
router.get('/admin/instructors', instructorsController.getAll);
router.post('/admin/instructors', instructorsController.create);
router.put('/admin/instructors/:id', instructorsController.update);
router.delete('/admin/instructors/:id', instructorsController.delete);

// Locations
router.get('/admin/locations', locationsController.getAll);
router.post('/admin/locations', locationsController.create);
router.put('/admin/locations/:id', locationsController.update);
router.delete('/admin/locations/:id', locationsController.delete);

// FAQs
router.get('/admin/faqs', faqsController.getAll);
router.post('/admin/faqs', faqsController.create);
router.put('/admin/faqs/:id', faqsController.update);
router.delete('/admin/faqs/:id', faqsController.delete);

// File Image Upload
router.post('/admin/upload', uploadImage);

// Activity / Audit Logs
router.get('/admin/logs', getAuditLogs);
router.get('/admin/logs/stats', getAuditLogStats);
router.delete('/admin/logs/:id', deleteAuditLog);
router.delete('/admin/logs', clearAuditLogs);

export default router;
