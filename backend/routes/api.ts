import { Router } from 'express';
import {
  getAcademyInfo,
  registerTrial,
  subscribeNewsletter,
} from '../controllers/academyController.js';

import { adminLogin, getAdminProfile } from '../controllers/authController.js';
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

router.get('/academy', getAcademyInfo);
router.post('/contact/trial', createMember);
router.post('/contact/inquiry', createContact);
router.post('/newsletter', subscribeNewsletter);

// Public read endpoints for website display
router.get('/public/events', getEvents);
router.get('/public/gallery', getGallery);
router.get('/public/announcements', getAnnouncements);

// ==========================================
// ADMIN AUTHENTICATION
// ==========================================
router.post('/admin/login', adminLogin);
router.get('/admin/me', requireAdminAuth, getAdminProfile);

// ==========================================
// PROTECTED ADMIN CMS REST ROUTES
// ==========================================
router.use('/admin', requireAdminAuth);

// Admin Dashboard Overview Stats
router.get('/admin/stats', getDashboardStats);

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

// File Image Upload
router.post('/admin/upload', uploadImage);

export default router;
