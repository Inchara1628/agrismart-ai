import express from 'express';
import multer from 'multer';
const router = express.Router();
import {
  detectDisease,
  getDiseaseScans,
  getDiseaseScanById,
} from '../controllers/disease.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }
});

router.post('/detect', protect, upload.single('image'), detectDisease);
router.get('/scans', protect, getDiseaseScans);
router.get('/scans/:id', protect, getDiseaseScanById);

export default router;