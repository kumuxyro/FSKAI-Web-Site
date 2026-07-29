import { Router } from 'express';
import {
  getAcademyInfo,
  registerTrial,
  subscribeNewsletter,
} from '../controllers/academyController.js';

const router = Router();

// Health check
router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    system: 'FSKAI Karate Association Express Backend API',
    timestamp: new Date().toISOString(),
  });
});

// Academy details
router.get('/academy', getAcademyInfo);

// Trial registration
router.post('/contact/trial', registerTrial);

// Newsletter subscription
router.post('/newsletter', subscribeNewsletter);

export default router;
