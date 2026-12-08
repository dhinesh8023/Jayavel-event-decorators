import express from 'express';
import rateLimit from 'express-rate-limit';
import { createBooking, getAvailability } from '../controllers/bookingController.js';
import {
  adminLogin,
  deleteBookingByAdmin,
  getAdminOverview,
  toggleBlockedDateByAdmin,
  updateBookingByAdmin
} from '../controllers/adminController.js';
import { downloadAdminPdfReport } from '../controllers/reportController.js';
import { createReview, deleteReviewByAdmin, getReviews } from '../controllers/reviewController.js';
import { getPublicSiteConfig, updateSiteConfigByAdmin, uploadMediaByAdmin } from '../controllers/siteConfigController.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

const bookingLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Please wait 15 minutes and try again.' }
});

router.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'Jayavel Wedding Events & Catering API' });
});

// Public Customer Routes
router.get('/site-config', getPublicSiteConfig);
router.get('/availability', getAvailability);
router.post('/bookings', bookingLimiter, createBooking);
router.get('/reviews', getReviews);
router.post('/reviews', bookingLimiter, createReview);

// Admin Auth & Protected Routes
router.post('/admin/login', loginLimiter, adminLogin);
router.get('/admin/overview', requireAdmin, getAdminOverview);
router.put('/admin/site-config', requireAdmin, updateSiteConfigByAdmin);
router.post('/admin/upload-media', requireAdmin, uploadMediaByAdmin);
router.patch('/admin/bookings/:id', requireAdmin, updateBookingByAdmin);
router.delete('/admin/bookings/:id', requireAdmin, deleteBookingByAdmin);
router.delete('/admin/reviews/:id', requireAdmin, deleteReviewByAdmin);
router.post('/admin/blocked-dates', requireAdmin, toggleBlockedDateByAdmin);
router.get('/admin/reports/pdf', requireAdmin, downloadAdminPdfReport);

export default router;
