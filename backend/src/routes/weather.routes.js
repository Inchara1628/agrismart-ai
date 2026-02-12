import express from 'express';
import {
  getCurrentWeather,
  get7DayForecast,
  getWeatherHistory,
} from '../controllers/weather.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

// All routes are protected
router.use(protect);

// Weather routes
router.get('/current', getCurrentWeather);
router.get('/forecast', get7DayForecast);
router.get('/history', getWeatherHistory);

export default router;