import express from 'express';
import {
  calculateIrrigation,
  getIrrigationSchedule,
  markComplete,
  getIrrigationHistory,
  smartCalculateIrrigation,   // ⬅️ add this
} from '../controllers/irrigation.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

// All routes are protected
router.use(protect);

// Irrigation routes
router.post('/calculate', calculateIrrigation);
router.get('/schedule', getIrrigationSchedule);
router.get('/history', getIrrigationHistory);
router.put('/:id/complete', markComplete);

// Smart recommendation route
router.post('/smart-calculate', smartCalculateIrrigation); // ⬅️ no need to pass protect again

export default router;
