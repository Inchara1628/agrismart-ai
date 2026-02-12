import IrrigationLog from '../models/IrrigationLog.js';
import User from '../models/User.js';
import axios from 'axios';

const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY;

// Base water needs (liters/acre/day)
const CROP_WATER_NEEDS = {
  Rice: 15000,
  Wheat: 8000,
  Cotton: 10000,
  Maize: 9000,
  Sugarcane: 18000,
  Tomato: 12000,
  Potato: 10000,
  Onion: 8000,
  Chili: 11000,
  Groundnut: 9000,
  Soybean: 8500,
  Pulses: 7000,
  Millets: 6000,
  Coffee: 14000,
  Tea: 13000,
};

/**
 * Create simple dummy forecast list similar to OpenWeather /forecast
 */
function createDummyForecastList() {
  const now = Math.floor(Date.now() / 1000);
  const list = [];
  for (let i = 0; i < 24; i++) {
    list.push({
      dt: now + i * 3 * 60 * 60,
      main: { temp: 30 + (i % 4) - 2 }, // around 28–32°C
      pop: 0.1, // 10% rain chance
      rain: {}, // no rain
    });
  }
  return list;
}

/**
 * Fetch weather safely.
 * - If no API key OR any error -> use fallback static weather
 */
async function getWeatherSafe(city) {
  // Fallback if no key at all
  if (!OPENWEATHER_API_KEY) {
    console.warn('OPENWEATHER_API_KEY not set. Using fallback weather.');
    const weatherData = {
      main: { temp: 30, humidity: 60 },
      rain: { '1h': 0 },
      coord: { lat: 12.97, lon: 77.59 }, // approx. Bangalore
    };
    const forecastList = createDummyForecastList();
    return { weatherData, forecastList, fromFallback: true };
  }

  try {
    // Current weather
    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      city
    )}&appid=${OPENWEATHER_API_KEY}&units=metric`;
    const weatherResponse = await axios.get(weatherUrl);
    const weatherData = weatherResponse.data;

    // 5-day / 3-hour forecast
    const { lat, lon } = weatherData.coord;
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}&units=metric`;
    const forecastResponse = await axios.get(forecastUrl);
    const forecastList = forecastResponse.data.list;

    return { weatherData, forecastList, fromFallback: false };
  } catch (error) {
    console.error(
      'Weather fetch failed, using fallback weather:',
      error.response?.data || error.message
    );
    const weatherData = {
      main: { temp: 30, humidity: 60 },
      rain: { '1h': 0 },
      coord: { lat: 12.97, lon: 77.59 },
    };
    const forecastList = createDummyForecastList();
    return { weatherData, forecastList, fromFallback: true };
  }
}

// @desc    Calculate irrigation requirements
// @route   POST /api/irrigation/calculate
// @access  Private
export const calculateIrrigation = async (req, res) => {
  try {
    const { cropType, farmSize, soilType } = req.body;

    if (!cropType || !farmSize || !soilType) {
      return res.status(400).json({
        success: false,
        message: 'Crop type, farm size, and soil type are required',
      });
    }

    // Get user's location (fallback to Bangalore)
    const user = await User.findById(req.user.id);
    const city = user?.location?.district || 'Bangalore';

    // === weather (safe) ===
    const { weatherData, forecastList, fromFallback } = await getWeatherSafe(
      city
    );

    const temperature = Math.round(weatherData.main.temp);
    const humidity = weatherData.main.humidity;
    const rainfall = weatherData.rain?.['1h'] || 0;

    // Next 24h for rain decision
    const next24h = forecastList.slice(0, 8);
    const rainExpected = next24h.some(
      (item) => (item.rain?.['3h'] || 0) > 2
    );
    const rainProbability = Math.round((next24h[0]?.pop || 0) * 100);

    // Pick ~3 days
    const threeDayForecast = [
      forecastList[0],
      forecastList[8],
      forecastList[16],
    ].filter(Boolean);

    // === water need calculations ===
    const baseWaterNeed = CROP_WATER_NEEDS[cropType] || 10000;

    let soilFactor = 1.0;
    const soil = soilType.toLowerCase();
    if (soil.includes('sandy')) {
      soilFactor = 1.2;
    } else if (soil.includes('clay')) {
      soilFactor = 0.85;
    } else if (
      soil.includes('red') ||
      soil.includes('black') ||
      soil.includes('loamy')
    ) {
      soilFactor = 1.0;
    }

    let weatherFactor = 1.0;
    let weatherReason = '';

    if (temperature > 35 && humidity < 40) {
      weatherFactor = 1.3;
      weatherReason = 'Hot and dry conditions require 30% more water';
    } else if (temperature > 30) {
      weatherFactor = 1.15;
      weatherReason = 'High temperature requires 15% more water';
    } else if (temperature < 20) {
      weatherFactor = 0.8;
      weatherReason = 'Cool weather requires 20% less water';
    } else {
      weatherReason = 'Normal weather conditions';
    }

    let irrigationRecommended = true;
    let reason = '';

    if (!fromFallback && rainExpected) {
      // Only trust rain prediction when using real API
      irrigationRecommended = false;
      reason = `Skip irrigation – ${rainProbability}% chance of rain in next 24 hours. Save water and electricity!`;
    } else if (!fromFallback && rainfall > 5) {
      irrigationRecommended = false;
      reason = 'Recent rainfall detected. Soil has sufficient moisture.';
    } else {
      reason = `Irrigation recommended. ${weatherReason}. ${soilType} adjustment applied.${
        fromFallback ? ' (Using default weather – no internet / API key.)' : ''
      }`;
    }

    const farmSizeNum = Number(farmSize);
    const waterPerAcre = Math.round(
      baseWaterNeed * soilFactor * weatherFactor
    );
    const waterNeeded = Math.round(waterPerAcre * farmSizeNum);

    const hoursNeeded = waterNeeded / 10000; // 10k L/hr pump
    const electricityCost = Math.round(hoursNeeded * 5 * 6); // 5 units/hr, ₹6/unit

    const dripWater = Math.round(waterNeeded * 0.5);
    const dripCost = Math.round(electricityCost * 0.5);
    const floodCost = electricityCost;

    const bestTime = 'Early Morning (5–8 AM) or Evening (5–8 PM)';

    const forecastData = threeDayForecast.map((item) => ({
      date: new Date(item.dt * 1000),
      precipitation: Math.round((item.pop || 0) * 100),
      temp: Math.round(item.main.temp),
    }));

    const irrigationLog = await IrrigationLog.create({
      userId: req.user.id,
      cropType,
      farmSize: farmSizeNum,
      soilType,
      weatherData: {
        temperature,
        humidity,
        rainfall,
        forecast: forecastData,
      },
      waterNeeded,
      waterPerAcre,
      irrigationRecommended,
      reason,
      bestTime,
      cost: {
        estimated: floodCost,
        dripCost,
        floodCost,
      },
      scheduledDate: new Date(),
    });

    // Gamification points
    user.totalPoints += 30;
    user.level = Math.floor(user.totalPoints / 500) + 1;
    await user.save();

    return res.json({
      success: true,
      data: irrigationLog,
      pointsEarned: 30,
      message: 'Irrigation plan calculated successfully',
    });
  } catch (error) {
    console.error(
      'Calculate irrigation error (UNEXPECTED):',
      error.response?.data || error.message
    );

    return res.status(error.response?.status || 500).json({
      success: false,
      message:
        error.response?.data?.message ||
        error.message ||
        'Error calculating irrigation',
    });
  }
};

// === schedule / complete / history stay same as before ===
export const getIrrigationSchedule = async (req, res) => {
  try {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 7);

    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7);

    const schedule = await IrrigationLog.find({
      userId: req.user.id,
      scheduledDate: {
        $gte: startDate,
        $lte: endDate,
      },
    })
      .sort({ scheduledDate: 1 })
      .select('-__v');

    return res.json({
      success: true,
      data: schedule,
    });
  } catch (error) {
    console.error('Get schedule error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching irrigation schedule',
      error: error.message,
    });
  }
};

export const markComplete = async (req, res) => {
  try {
    const irrigationLog = await IrrigationLog.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!irrigationLog) {
      return res.status(404).json({
        success: false,
        message: 'Irrigation log not found',
      });
    }

    if (irrigationLog.completed) {
      return res.status(400).json({
        success: false,
        message: 'Irrigation already marked as complete',
      });
    }

    irrigationLog.completed = true;
    irrigationLog.completedAt = new Date();
    await irrigationLog.save();

    const user = await User.findById(req.user.id);
    user.totalPoints += 20;
    user.level = Math.floor(user.totalPoints / 500) + 1;
    await user.save();

    return res.json({
      success: true,
      data: irrigationLog,
      pointsEarned: 20,
      message: 'Irrigation marked as complete!',
    });
  } catch (error) {
    console.error('Mark complete error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error marking irrigation as complete',
      error: error.message,
    });
  }
};

export const getIrrigationHistory = async (req, res) => {
  try {
    const history = await IrrigationLog.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(20)
      .select('-__v');

    return res.json({
      success: true,
      data: history,
    });
  } catch (error) {
    console.error('Get history error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching irrigation history',
      error: error.message,
    });
  }
};

export const smartCalculateIrrigation = (req, res) => {
  return calculateIrrigation(req, res);
};
