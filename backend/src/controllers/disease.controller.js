import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
import { v2 as cloudinary } from 'cloudinary';
import DiseaseScan from '../models/DiseaseScan.js';
import User from '../models/User.js';

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:5001';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const detectDisease = async (req, res) => {
  let localFilePath = null;
  
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided',
      });
    }

    localFilePath = req.file.path;

    const formData = new FormData();
    formData.append('image', fs.createReadStream(localFilePath));

    const mlResponse = await axios.post(
      `${ML_SERVICE_URL}/api/ml/disease-detection`,
      formData,
      {
        headers: formData.getHeaders(),
        maxContentLength: Infinity,
        maxBodyLength: Infinity,
      }
    );

    if (!mlResponse.data.success) {
      throw new Error('ML service returned error');
    }

    const mlData = mlResponse.data.data;

    let cloudinaryUrl = null;
    try {
      const uploadResult = await cloudinary.uploader.upload(localFilePath, {
        folder: 'krishi-mitra/disease-scans',
        resource_type: 'image',
      });
      cloudinaryUrl = uploadResult.secure_url;
    } catch (cloudinaryError) {
      console.error('Cloudinary upload error:', cloudinaryError);
    }

    const diseaseScan = await DiseaseScan.create({
      userId: req.user.id,
      imageUrl: cloudinaryUrl || localFilePath,
      plant: mlData.plant,
      disease: mlData.disease,
      diseaseKn: mlData.diseaseKn,
      confidence: mlData.confidence,
      severity: mlData.severity,
      treatment: mlData.treatment,
      isHealthy: mlData.isHealthy,
    });

    if (localFilePath && fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath);
    }

    const user = await User.findById(req.user.id);
    const pointsEarned = 15;
    user.totalPoints += pointsEarned;
    await user.save();

    res.json({
      success: true,
      data: diseaseScan,
      pointsEarned,
      message: 'Disease detection completed successfully',
    });
  } catch (error) {
    console.error('Disease detection error:', error.message);
    
    if (localFilePath && fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath);
    }
    
    res.status(500).json({
      success: false,
      message: error.response?.data?.message || 'Failed to detect disease',
    });
  }
};

export const getDiseaseScans = async (req, res) => {
  try {
    const scans = await DiseaseScan.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(20);

    res.json({
      success: true,
      count: scans.length,
      data: scans,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getDiseaseScanById = async (req, res) => {
  try {
    const scan = await DiseaseScan.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!scan) {
      return res.status(404).json({
        success: false,
        message: 'Scan not found',
      });
    }

    res.json({
      success: true,
      data: scan,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};