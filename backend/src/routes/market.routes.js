import express from 'express';
import {
  getAllPrices,
  getCropPrice,
  comparePrices,
  getBestSellingTime,
  seedMarketData,
} from '../controllers/market.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/', protect, getAllPrices);
router.get('/:crop', protect, getCropPrice);
router.post('/compare', protect, comparePrices);
router.get('/:crop/best-time', protect, getBestSellingTime);
router.post('/seed', seedMarketData);

export default router;
