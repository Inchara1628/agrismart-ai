import express from 'express';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import { protect } from '../middleware/auth.middleware.js';
import {
  analyzeSoil,
  getSoilHistory,
  getSoilTest,
  detectSoilType,
} from '../controllers/soil.controller.js';

const router = express.Router();

// Ensure upload folder exists
const uploadDir = 'uploads/soil';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer disk storage (so req.file.path works)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

// Soil analysis routes
router.post('/analyze', protect, analyzeSoil);
router.get('/history', protect, getSoilHistory);
router.get('/:id', protect, getSoilTest);

// Soil type detection from image
router.post(
  '/detect-type',
  protect,
  upload.single('image'),
  detectSoilType
);

export default router;
