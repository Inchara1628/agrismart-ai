import express from 'express';
import {
  getSustainability,
  addPractice,
  getMonthlyData,
  getLeaderboard,
  getTips,
} from '../controllers/sustainability.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

// Get current user's sustainability data
router.get('/', protect, getSustainability);

// Add a new sustainable practice
router.post('/practice', protect, addPractice);

// Get last 12 months of sustainability data
router.get('/monthly', protect, getMonthlyData);

// Leaderboard of top farmers by carbon saved
router.get('/leaderboard', protect, getLeaderboard);

// Static tips for sustainability
router.get('/tips', protect, getTips);

export default router;
