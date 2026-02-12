import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Cloud,
  CloudRain,
  Sun,
  Wind,
  Droplets,
  Eye,
  Gauge,
  Sunrise,
  Sunset,
  ThermometerSun,
  Calendar,
  MapPin,
  AlertTriangle,
  Sprout,
  Tractor,
  CloudDrizzle,
  CloudSnow,
  CloudFog
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

export default function WeatherPage() {
  const { t, i18n } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchWeatherData();
  }, []);

  const fetchWeatherData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Get user location from localStorage or use default
      const userLocation = JSON.parse(localStorage.getItem('userLocation') || '{}');
      const lat = userLocation.latitude || 13.0827; // Default: Bangalore
      const lon = userLocation.longitude || 77.5877;

      // Fetch current weather
      const weatherResponse = await axios.get(`http://localhost:5173/api/weather/current`, {
        params: { lat, lon }
      });

      // Fetch 7-day forecast
      const forecastResponse = await axios.get(`http://localhost:5173/api/weather/forecast`, {
        params: { lat, lon }
      });

      setWeather(weatherResponse.data.data);
      setForecast(forecastResponse.data.data);
      setLocation(weatherResponse.data.data.location);
      setLoading(false);
    } catch (err) {
      console.error('Weather fetch error:', err);
      // Use mock data if API fails
      setWeather(getMockWeather());
      setForecast(getMockForecast());
      setLocation({ name: 'Halaguru', district: 'Hassan', state: 'Karnataka' });
      setLoading(false);
    }
  };

  const getMockWeather = () => ({
    temperature: 28,
    feels_like: 30,
    description: 'Partly Cloudy',
    humidity: 65,
    wind_speed: 12,
    pressure: 1013,
    visibility: 8,
    uv_index: 6,
    sunrise: '06:15 AM',
    sunset: '06:30 PM',
    rain_probability: 20,
    location: { name: 'Halaguru', district: 'Hassan', state: 'Karnataka' }
  });

  const getMockForecast = () => [
    { date: 'Today', day: 'Mon', temp_max: 30, temp_min: 22, condition: 'Partly Cloudy', rain: 20, icon: 'partly-cloudy' },
    { date: 'Tomorrow', day: 'Tue', temp_max: 32, temp_min: 23, condition: 'Rainy', rain: 80, icon: 'rainy' },
    { date: 'Wed', day: 'Wed', temp_max: 29, temp_min: 21, condition: 'Rainy', rain: 90, icon: 'rainy' },
    { date: 'Thu', day: 'Thu', temp_max: 28, temp_min: 20, condition: 'Cloudy', rain: 40, icon: 'cloudy' },
    { date: 'Fri', day: 'Fri', temp_max: 31, temp_min: 22, condition: 'Sunny', rain: 10, icon: 'sunny' },
    { date: 'Sat', day: 'Sat', temp_max: 33, temp_min: 24, condition: 'Sunny', rain: 5, icon: 'sunny' },
    { date: 'Sun', day: 'Sun', temp_max: 32, temp_min: 23, condition: 'Partly Cloudy', rain: 15, icon: 'partly-cloudy' }
  ];

  const getWeatherIcon = (condition) => {
    const conditionLower = condition?.toLowerCase() || '';
    if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) return CloudRain;
    if (conditionLower.includes('cloud')) return Cloud;
    if (conditionLower.includes('sun') || conditionLower.includes('clear')) return Sun;
    if (conditionLower.includes('fog') || conditionLower.includes('mist')) return CloudFog;
    if (conditionLower.includes('snow')) return CloudSnow;
    return Cloud;
  };

  const getFarmingAdvice = () => {
    if (!forecast || forecast.length === 0) return [];

    const tomorrow = forecast[1] || forecast[0];
    const advice = [];

    // Check tomorrow's weather for irrigation advice
    if (tomorrow.rain >= 70) {
      advice.push({
        icon: CloudRain,
        color: 'text-blue-400',
        title: i18n.language === 'en' ? '⚠️ Heavy Rain Tomorrow' : '⚠️ ನಾಳೆ ಭಾರೀ ಮಳೆ',
        message: i18n.language === 'en' 
          ? 'Do not water crops tomorrow. Expected rainfall will provide sufficient water. Prepare drainage.'
          : 'ನಾಳೆ ಬೆಳೆಗಳಿಗೆ ನೀರುಹಾಕಬೇಡಿ. ನಿರೀಕ್ಷಿತ ಮಳೆಯು ಸಾಕಷ್ಟು ನೀರನ್ನು ಒದಗಿಸುತ್ತದೆ. ಒಳಚರಂಡಿ ತಯಾರಿಸಿ.'
      });
    } else if (tomorrow.rain >= 40 && tomorrow.rain < 70) {
      advice.push({
        icon: CloudDrizzle,
        color: 'text-cyan-400',
        title: i18n.language === 'en' ? '🌦️ Light Rain Expected' : '🌦️ ಸಣ್ಣ ಮಳೆ ನಿರೀಕ್ಷೆ',
        message: i18n.language === 'en'
          ? 'Reduce irrigation by 50% tomorrow. Light rain expected which will help with moisture.'
          : 'ನಾಳೆ ನೀರಾವರಿಯನ್ನು 50% ರಷ್ಟು ಕಡಿಮೆ ಮಾಡಿ. ಸಣ್ಣ ಮಳೆಯು ತೇವಾಂಶಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.'
      });
    } else if (tomorrow.rain < 20 && tomorrow.temp_max > 32) {
      advice.push({
        icon: Sun,
        color: 'text-orange-400',
        title: i18n.language === 'en' ? '☀️ Hot & Dry Tomorrow' : '☀️ ನಾಳೆ ಬಿಸಿ ಮತ್ತು ಒಣ',
        message: i18n.language === 'en'
          ? 'Ensure adequate irrigation tomorrow. High temperature and no rain expected. Water crops in early morning or evening.'
          : 'ನಾಳೆ ಸಾಕಷ್ಟು ನೀರಾವರಿ ಖಚಿತಪಡಿಸಿ. ಹೆಚ್ಚಿನ ತಾಪಮಾನ ಮತ್ತು ಮಳೆಯಿಲ್ಲ. ಬೆಳಿಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ಬೆಳೆಗಳಿಗೆ ನೀರುಹಾಕಿ.'
      });
    }

    // Check for pest warnings
    if (weather?.humidity > 70 && weather?.temperature > 25) {
      advice.push({
        icon: AlertTriangle,
        color: 'text-red-400',
        title: i18n.language === 'en' ? '🐛 Pest Alert' : '🐛 ಕೀಟ ಎಚ್ಚರಿಕೆ',
        message: i18n.language === 'en'
          ? 'High humidity + warm temperature = ideal for pests. Check crops regularly and apply neem oil if needed.'
          : 'ಹೆಚ್ಚಿನ ತೇವಾಂಶ + ಬೆಚ್ಚಗಿನ ತಾಪಮಾನ = ಕೀಟಗಳಿಗೆ ಸೂಕ್ತ. ಬೆಳೆಗಳನ್ನು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಅಗತ್ಯವಿದ್ದರೆ ಬೇವಿನ ಎಣ್ಣೆ ಹಾಕಿ.'
      });
    }

    // Fertilizer application advice
    if (tomorrow.rain < 30 && weather?.wind_speed < 15) {
      advice.push({
        icon: Sprout,
        color: 'text-green-400',
        title: i18n.language === 'en' ? '🌱 Good Day for Fertilizing' : '🌱 ಗೊಬ್ಬರ ಹಾಕಲು ಒಳ್ಳೆಯ ದಿನ',
        message: i18n.language === 'en'
          ? 'Tomorrow is ideal for applying fertilizers. Low rain probability and moderate wind speed.'
          : 'ನಾಳೆ ಗೊಬ್ಬರ ಹಾಕಲು ಸೂಕ್ತ. ಕಡಿಮೆ ಮಳೆ ಸಾಧ್ಯತೆ ಮತ್ತು ಮಧ್ಯಮ ಗಾಳಿ ವೇಗ.'
      });
    }

    // Spraying advice
    if (tomorrow.rain < 20 && tomorrow.temp_max < 30) {
      advice.push({
        icon: Tractor,
        color: 'text-purple-400',
        title: i18n.language === 'en' ? '🚜 Good for Spraying' : '🚜 ಸಿಂಪಡಿಸಲು ಒಳ್ಳೆಯದು',
        message: i18n.language === 'en'
          ? 'Tomorrow is suitable for pesticide/fungicide spraying. Mild temperature and no rain.'
          : 'ನಾಳೆ ಕೀಟನಾಶಕ/ಶಿಲೀಂಧ್ರನಾಶಕ ಸಿಂಪಡಿಸಲು ಸೂಕ್ತ. ಸೌಮ್ಯ ತಾಪಮಾನ ಮತ್ತು ಮಳೆಯಿಲ್ಲ.'
      });
    }

    return advice;
  };

  const translateText = (text) => {
    // Basic translation mapping (you can add Google Translate API here)
    const translations = {
      'Temperature': 'ತಾಪಮಾನ',
      'Feels Like': 'ಅನಿಸುತ್ತದೆ',
      'Humidity': 'ತೇವಾಂಶ',
      'Wind Speed': 'ಗಾಳಿ ವೇಗ',
      'Pressure': 'ಒತ್ತಡ',
      'Visibility': 'ಗೋಚರತೆ',
      'UV Index': 'UV ಸೂಚ್ಯಂಕ',
      'Rain Chance': 'ಮಳೆ ಸಾಧ್ಯತೆ',
      'Sunrise': 'ಸೂರ್ಯೋದಯ',
      'Sunset': 'ಸೂರ್ಯಾಸ್ತ'
    };

    return i18n.language === 'kn' && translations[text] ? translations[text] : text;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400">
            {i18n.language === 'en' ? 'Loading weather data...' : 'ಹವಾಮಾನ ದತ್ತಾಂಶ ಲೋಡ್ ಆಗುತ್ತಿದೆ...'}
          </p>
        </div>
      </div>
    );
  }

  const WeatherIcon = getWeatherIcon(weather?.description);
  const farmingAdvice = getFarmingAdvice();

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold text-white">
              {i18n.language === 'en' ? 'Weather Forecast' : 'ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ'}
            </h1>
            <button
              onClick={fetchWeatherData}
              className="px-4 py-2 bg-slate-800 border border-green-500/30 text-green-400 rounded-lg hover:bg-slate-700 transition-all"
            >
              {i18n.language === 'en' ? '🔄 Refresh' : '🔄 ರಿಫ್ರೆಶ್'}
            </button>
          </div>
          <div className="flex items-center space-x-2 text-slate-400">
            <MapPin className="w-4 h-4" />
            <span>
              {location?.name || 'Halaguru'}, {location?.district || 'Hassan'}, {location?.state || 'Karnataka'}
            </span>
          </div>
        </motion.div>

        {/* Current Weather - Large Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 backdrop-blur-lg border border-blue-500/30 rounded-2xl p-8 mb-6 shadow-2xl"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex items-center space-x-6">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center shadow-2xl shadow-blue-500/50">
                <WeatherIcon className="w-16 h-16 text-white" />
              </div>
              <div>
                <div className="text-6xl font-bold text-white mb-2">
                  {weather?.temperature}°C
                </div>
                <div className="text-xl text-slate-300 mb-1">{weather?.description}</div>
                <div className="text-sm text-slate-400">
                  {translateText('Feels Like')}: {weather?.feels_like}°C
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900/50 rounded-xl p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Droplets className="w-5 h-5 text-blue-400" />
                  <span className="text-sm text-slate-400">{translateText('Humidity')}</span>
                </div>
                <div className="text-2xl font-bold text-white">{weather?.humidity}%</div>
              </div>

              <div className="bg-slate-900/50 rounded-xl p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Wind className="w-5 h-5 text-cyan-400" />
                  <span className="text-sm text-slate-400">{translateText('Wind Speed')}</span>
                </div>
                <div className="text-2xl font-bold text-white">{weather?.wind_speed} km/h</div>
              </div>

              <div className="bg-slate-900/50 rounded-xl p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Gauge className="w-5 h-5 text-purple-400" />
                  <span className="text-sm text-slate-400">{translateText('Pressure')}</span>
                </div>
                <div className="text-2xl font-bold text-white">{weather?.pressure} mb</div>
              </div>

              <div className="bg-slate-900/50 rounded-xl p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Eye className="w-5 h-5 text-green-400" />
                  <span className="text-sm text-slate-400">{translateText('Visibility')}</span>
                </div>
                <div className="text-2xl font-bold text-white">{weather?.visibility} km</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-700/50">
            <div className="flex items-center space-x-3">
              <Sunrise className="w-6 h-6 text-orange-400" />
              <div>
                <div className="text-xs text-slate-400">{translateText('Sunrise')}</div>
                <div className="text-lg font-semibold text-white">{weather?.sunrise}</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Sunset className="w-6 h-6 text-pink-400" />
              <div>
                <div className="text-xs text-slate-400">{translateText('Sunset')}</div>
                <div className="text-lg font-semibold text-white">{weather?.sunset}</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <ThermometerSun className="w-6 h-6 text-yellow-400" />
              <div>
                <div className="text-xs text-slate-400">{translateText('UV Index')}</div>
                <div className="text-lg font-semibold text-white">{weather?.uv_index}</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Farming Advice - Weather Based */}
        {farmingAdvice.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <h2 className="text-2xl font-bold text-white mb-4">
              {i18n.language === 'en' ? '🌾 Farming Advice' : '🌾 ಕೃಷಿ ಸಲಹೆ'}
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {farmingAdvice.map((advice, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-slate-800/50 border border-green-500/30 rounded-xl p-6 hover:border-green-500/50 transition-all"
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 bg-slate-900/50 rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <advice.icon className={`w-6 h-6 ${advice.color}`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-2">{advice.title}</h3>
                      <p className="text-sm text-slate-300 leading-relaxed">{advice.message}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* 7-Day Forecast */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4">
            {i18n.language === 'en' ? '📅 7-Day Forecast' : '📅 7-ದಿನಗಳ ಮುನ್ಸೂಚನೆ'}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-7 gap-4">
            {forecast.map((day, index) => {
              const DayIcon = getWeatherIcon(day.condition);
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-slate-800/50 border border-green-500/20 rounded-xl p-4 hover:border-green-500/40 transition-all text-center"
                >
                  <div className="font-semibold text-white mb-2">
                    {index === 0 ? (i18n.language === 'en' ? 'Today' : 'ಇಂದು') : 
                     index === 1 ? (i18n.language === 'en' ? 'Tomorrow' : 'ನಾಳೆ') : day.day}
                  </div>
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                    <DayIcon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">
                    {day.temp_max}°
                  </div>
                  <div className="text-sm text-slate-400 mb-2">
                    {day.temp_min}°
                  </div>
                  <div className="text-xs text-slate-400 mb-2">{day.condition}</div>
                  <div className="flex items-center justify-center space-x-1 text-blue-400">
                    <CloudRain className="w-4 h-4" />
                    <span className="text-sm">{day.rain}%</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}