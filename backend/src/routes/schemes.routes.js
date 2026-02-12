import express from 'express';
import {
  getAllSchemes,
  getSchemeById,
  checkEligibility,
  seedSchemes,
} from '../controllers/schemes.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

// Routes
router.get('/', protect, getAllSchemes);
router.get('/:id', protect, getSchemeById);
router.post('/:schemeId/check-eligibility', protect, checkEligibility);
router.post('/seed', seedSchemes);

export default router;
