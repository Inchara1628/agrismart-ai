import express from 'express';
import {
  recommendCrop,
  getCropRecommendations,
  getCropRecommendationById,
  recommendCropAuto,  // ⬅️ import it
} from '../controllers/crop.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

// Manual crop recommendation
router.post('/recommend', protect, recommendCrop);

// Get previous recommendations
router.get('/recommendations', protect, getCropRecommendations);
router.get('/recommendations/:id', protect, getCropRecommendationById);

// Auto crop recommendation using location + soil type
router.post('/recommend-auto', protect, recommendCropAuto);

export default router;
