import WeatherHistory from '../models/WeatherHistory.js';
import User from '../models/User.js';
import axios from 'axios';

const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY;
const CACHE_DURATION = 30 * 60 * 1000; // 30 minutes

// @desc    Get current weather
// @route   GET /api/weather/current
// @access  Private
export const getCurrentWeather = async (req, res) => {
  try {
    const { city } = req.query;
    
    if (!city) {
      return res.status(400).json({
        success: false,
        message: 'City is required',
      });
    }

    // Check cache
    const cached = await WeatherHistory.findOne({
      userId: req.user.id,
      'location.city': city,
      fetchedAt: { $gte: new Date(Date.now() - CACHE_DURATION) },
    }).sort({ fetchedAt: -1 });

    if (cached) {
      console.log('Weather cache hit for:', city);
      return res.json({
        success: true,
        data: cached,
        fromCache: true,
      });
    }

    // Fetch from OpenWeatherMap API
    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${OPENWEATHER_API_KEY}&units=metric`;
    
    const weatherResponse = await axios.get(weatherUrl);
    const data = weatherResponse.data;

    // Prepare weather data
    const weatherData = {
      userId: req.user.id,
      location: {
        city: data.name,
        country: data.sys.country,
        coordinates: {
          lat: data.coord.lat,
          lon: data.coord.lon,
        },
      },
      current: {
        temp: Math.round(data.main.temp),
        feelsLike: Math.round(data.main.feels_like),
        humidity: data.main.humidity,
        pressure: data.main.pressure,
        windSpeed: Math.round(data.wind.speed * 3.6), // m/s to km/h
        visibility: Math.round(data.visibility / 1000), // meters to km
        uvIndex: 0, // Will need separate API call for UV
        weather: data.weather[0].main,
        description: data.weather[0].description,
        icon: data.weather[0].icon,
      },
      fetchedAt: new Date(),
    };

    // Save to database
    const weatherHistory = await WeatherHistory.create(weatherData);

    // Award points to user
    const user = await User.findById(req.user.id);
    user.totalPoints += 5;
    user.level = Math.floor(user.totalPoints / 500) + 1;
    await user.save();

    console.log('Weather fetched from API for:', city);

    res.json({
      success: true,
      data: weatherHistory,
      pointsEarned: 5,
      fromCache: false,
    });
  } catch (error) {
    console.error('Get weather error:', error.response?.data || error.message);
    res.status(500).json({
      success: false,
      message: 'Error fetching weather data',
      error: error.message,
    });
  }
};

// @desc    Get 7-day forecast
// @route   GET /api/weather/forecast
// @access  Private
export const get7DayForecast = async (req, res) => {
  try {
    const { city } = req.query;
    
    if (!city) {
      return res.status(400).json({
        success: false,
        message: 'City is required',
      });
    }

    // Get coordinates first
    const geoUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${OPENWEATHER_API_KEY}`;
    const geoResponse = await axios.get(geoUrl);
    const { lat, lon } = geoResponse.data.coord;

    // Fetch 7-day forecast
    const forecastUrl = `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&exclude=minutely,hourly,alerts&appid=${OPENWEATHER_API_KEY}&units=metric`;
    
    const forecastResponse = await axios.get(forecastUrl);
    const forecastData = forecastResponse.data.daily.slice(0, 7);

    // Format forecast
    const forecast = forecastData.map(day => ({
      date: new Date(day.dt * 1000),
      tempMin: Math.round(day.temp.min),
      tempMax: Math.round(day.temp.max),
      weather: day.weather[0].main,
      description: day.weather[0].description,
      icon: day.weather[0].icon,
      precipitation: Math.round((day.pop || 0) * 100),
      humidity: day.humidity,
      windSpeed: Math.round(day.wind_speed * 3.6),
    }));

    // Update weather history with forecast
    await WeatherHistory.findOneAndUpdate(
      {
        userId: req.user.id,
        'location.city': city,
      },
      {
        $set: { forecast, fetchedAt: new Date() },
      },
      { sort: { fetchedAt: -1 } }
    );

    res.json({
      success: true,
      data: forecast,
    });
  } catch (error) {
    console.error('Get forecast error:', error.response?.data || error.message);
    res.status(500).json({
      success: false,
      message: 'Error fetching forecast data',
      error: error.message,
    });
  }
};

// @desc    Get weather history
// @route   GET /api/weather/history
// @access  Private
export const getWeatherHistory = async (req, res) => {
  try {
    const history = await WeatherHistory.find({ userId: req.user.id })
      .sort({ fetchedAt: -1 })
      .limit(10)
      .select('-__v');

    res.json({
      success: true,
      data: history,
    });
  } catch (error) {
    console.error('Get history error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching weather history',
      error: error.message,
    });
  }
};