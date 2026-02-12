import axios from 'axios';
import CropRecommendation from '../models/CropRecommendation.js';
import User from '../models/User.js';

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:5001';

export const recommendCrop = async (req, res) => {
  try {
    const { N, P, K, temperature, humidity, ph, rainfall } = req.body;
    if (!N || !P || !K || !temperature || !humidity || !ph || !rainfall) {
      return res.status(400).json({
        success: false,
        message: 'All soil and climate parameters are required',
      });
    }

    const mlResponse = await axios.post(`${ML_SERVICE_URL}/api/ml/crop-recommendation`, {
      N: parseFloat(N),
      P: parseFloat(P),
      K: parseFloat(K),
      temperature: parseFloat(temperature),
      humidity: parseFloat(humidity),
      ph: parseFloat(ph),
      rainfall: parseFloat(rainfall),
    });

    if (!mlResponse.data.success) {
      throw new Error('ML service returned error');
    }

    const mlData = mlResponse.data.data;

    const recommendation = await CropRecommendation.create({
      userId: req.user.id,
      soilData: {
        nitrogen: N,
        phosphorus: P,
        potassium: K,
        ph,
      },
      climateData: {
        temperature,
        humidity,
        rainfall,
      },
      recommendations: mlData.recommendations,
      topRecommendation: mlData.topRecommendation,
      suitabilityScore: mlData.suitability.score,
    });

    const user = await User.findById(req.user.id);
    const pointsEarned = 20;
    user.totalPoints += pointsEarned;
    await user.save();

    res.json({
      success: true,
      data: recommendation,
      pointsEarned,
      message: 'Crop recommendations generated successfully',
    });
  } catch (error) {
    console.error('Crop recommendation error:', error.message);
    res.status(500).json({
      success: false,
      message: error.response?.data?.message || 'Failed to get crop recommendations',
    });
  }
};

export const getCropRecommendations = async (req, res) => {
  try {
    const recommendations = await CropRecommendation.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      success: true,
      count: recommendations.length,
      data: recommendations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getCropRecommendationById = async (req, res) => {
  try {
    const recommendation = await CropRecommendation.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!recommendation) {
      return res.status(404).json({
        success: false,
        message: 'Recommendation not found',
      });
    }

    res.json({
      success: true,
      data: recommendation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// ADD THIS NEW FUNCTION:
export const recommendCropAuto = async (req, res) => {
  try {
    const { latitude, longitude, state, district, soilType, landSize, mainCrop } = req.body;

    if (!latitude || !longitude) {
      return res.status(400).json({
        success: false,
        message: 'Location (latitude, longitude) is required',
      });
    }

    // Fetch weather data
    const weatherResponse = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`
    );
    const weather = weatherResponse.data;

    // Estimate NPK based on soil type and location
    const npkEstimates = estimateNPKFromSoil(soilType, state);

    // Build ML request
    const mlRequest = {
      N: npkEstimates.N,
      P: npkEstimates.P,
      K: npkEstimates.K,
      temperature: weather.main.temp,
      humidity: weather.main.humidity,
      ph: npkEstimates.ph,
      rainfall: weather.rain?.['1h'] ? weather.rain['1h'] * 30 : 100, // Estimate monthly
    };

    // Call ML service
    const mlResponse = await axios.post(`${ML_SERVICE_URL}/api/ml/crop-recommendation`, mlRequest);

    if (!mlResponse.data.success) {
      throw new Error('ML service returned error');
    }

    const mlData = mlResponse.data.data;

    // Save to database
    const recommendation = await CropRecommendation.create({
      userId: req.user.id,
      soilData: {
        nitrogen: npkEstimates.N,
        phosphorus: npkEstimates.P,
        potassium: npkEstimates.K,
        ph: npkEstimates.ph,
      },
      climateData: {
        temperature: weather.main.temp,
        humidity: weather.main.humidity,
        rainfall: mlRequest.rainfall,
      },
      recommendations: mlData.recommendations,
      topRecommendation: mlData.topRecommendation,
      suitabilityScore: mlData.suitability.score,
      isAuto: true,
    });

    // Award points
    const user = await User.findById(req.user.id);
    const pointsEarned = 20;
    user.totalPoints += pointsEarned;
    await user.save();

    res.json({
      success: true,
      data: recommendation,
      pointsEarned,
      message: 'Auto-recommendations generated successfully',
    });
  } catch (error) {
    console.error('Auto recommendation error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to generate auto-recommendations',
    });
  }
};

// Helper function to estimate NPK from soil type
function estimateNPKFromSoil(soilType, state) {
  const soilNPK = {
    sandy: { N: 40, P: 25, K: 30, ph: 6.0 },
    loamy: { N: 70, P: 50, K: 50, ph: 6.5 },
    black: { N: 80, P: 60, K: 55, ph: 7.2 },
    red: { N: 60, P: 40, K: 45, ph: 6.3 },
    clayey: { N: 75, P: 55, K: 60, ph: 7.0 },
    alluvial: { N: 85, P: 65, K: 70, ph: 6.8 },
    unknown: { N: 60, P: 45, K: 50, ph: 6.5 },
  };

  return soilNPK[soilType] || soilNPK.unknown;
}