import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Leaf,
  Sprout,
  TrendingUp,
  Calendar,
  DollarSign,
  Info,
  Loader,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

export default function CropRecommendationPage() {
  const { t, i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState('soil');
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState(null);
  const [error, setError] = useState(null);

  // Form data
  const [soilData, setSoilData] = useState({
    nitrogen: 50,
    phosphorus: 30,
    potassium: 25
  });

  const [climateData, setClimateData] = useState({
    temperature: 25,
    humidity: 60,
    rainfall: 120
  });

  const [pH, setPH] = useState(6.5);

  const handleGetRecommendations = async () => {
    try {
      setLoading(true);
      setError(null);
      setRecommendations(null);

      // Combine all data
      const requestData = {
        nitrogen: parseFloat(soilData.nitrogen),
        phosphorus: parseFloat(soilData.phosphorus),
        potassium: parseFloat(soilData.potassium),
        temperature: parseFloat(climateData.temperature),
        humidity: parseFloat(climateData.humidity),
        rainfall: parseFloat(climateData.rainfall),
        ph: parseFloat(pH)
      };

      console.log('Sending request:', requestData);

      // FIXED: Correct API endpoint
      const response = await axios.post(
        'http://localhost:5001/api/ml/crop-recommendation',
        requestData,
        {
          headers: {
            'Content-Type': 'application/json'
          },
          timeout: 10000 // 10 second timeout
        }
      );

      console.log('Response:', response.data);

      if (response.data.success) {
        setRecommendations(response.data.recommendations);
      } else {
        setError('Failed to get recommendations. Please try again.');
      }

      setLoading(false);
    } catch (err) {
      console.error('Error:', err);
      setLoading(false);
      
      if (err.code === 'ECONNABORTED') {
        setError('Request timeout. Please check if ML service is running.');
      } else if (err.response) {
        setError(`Server error: ${err.response.data?.error || 'Unknown error'}`);
      } else if (err.request) {
        setError('Cannot connect to ML service. Please ensure it\'s running on port 5001.');
      } else {
        setError(`Error: ${err.message}`);
      }
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-3xl font-bold text-white mb-2">
            {i18n.language === 'en' ? '🌾 Crop Recommendation' : '🌾 ಬೆಳೆ ಶಿಫಾರಸು'}
          </h1>
          <p className="text-slate-400">
            {i18n.language === 'en'
              ? 'Get AI-powered crop recommendations based on soil and climate data'
              : 'ಮಣ್ಣು ಮತ್ತು ಹವಾಮಾನ ದತ್ತಾಂಶದ ಆಧಾರದ ಮೇಲೆ AI ಚಾಲಿತ ಬೆಳೆ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ'
            }
          </p>
        </motion.div>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-500/10 border border-red-500/50 rounded-xl p-4 mb-6 flex items-start space-x-3"
          >
            <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-red-400 mb-1">Error</div>
              <div className="text-red-300 text-sm">{error}</div>
              <div className="text-red-300 text-xs mt-2">
                💡 Make sure ML service is running: <code className="bg-red-900/30 px-2 py-1 rounded">python app.py</code>
              </div>
            </div>
          </motion.div>
        )}

        {/* Tabs */}
        <div className="flex space-x-2 mb-6 border-b border-slate-700">
          <button
            onClick={() => setActiveTab('soil')}
            className={`px-6 py-3 font-semibold transition-all ${
              activeTab === 'soil'
                ? 'text-green-400 border-b-2 border-green-400'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {i18n.language === 'en' ? 'Soil Data' : 'ಮಣ್ಣಿನ ದತ್ತಾಂಶ'}
          </button>
          <button
            onClick={() => setActiveTab('climate')}
            className={`px-6 py-3 font-semibold transition-all ${
              activeTab === 'climate'
                ? 'text-green-400 border-b-2 border-green-400'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {i18n.language === 'en' ? 'Climate Data' : 'ಹವಾಮಾನ ದತ್ತಾಂಶ'}
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <div>
            {activeTab === 'soil' && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-slate-800/50 border border-green-500/20 rounded-xl p-6 space-y-6"
              >
                <h2 className="text-xl font-bold text-white mb-4">
                  {i18n.language === 'en' ? 'Soil Parameters' : 'ಮಣ್ಣಿನ ನಿಯತಾಂಕಗಳು'}
                </h2>

                {/* Nitrogen */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-slate-300 font-medium">
                      {i18n.language === 'en' ? 'Nitrogen (N)' : 'ಸಾರಜನಕ (N)'}
                    </label>
                    <span className="text-green-400 font-bold">{soilData.nitrogen} kg/ha</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="150"
                    value={soilData.nitrogen}
                    onChange={(e) => setSoilData({ ...soilData, nitrogen: e.target.value })}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-green-500"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>0 (Low)</span>
                    <span>75 (Medium)</span>
                    <span>150 (High)</span>
                  </div>
                </div>

                {/* Phosphorus */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-slate-300 font-medium">
                      {i18n.language === 'en' ? 'Phosphorus (P)' : 'ರಂಜಕ (P)'}
                    </label>
                    <span className="text-blue-400 font-bold">{soilData.phosphorus} kg/ha</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={soilData.phosphorus}
                    onChange={(e) => setSoilData({ ...soilData, phosphorus: e.target.value })}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>0 (Low)</span>
                    <span>50 (Medium)</span>
                    <span>100 (High)</span>
                  </div>
                </div>

                {/* Potassium */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-slate-300 font-medium">
                      {i18n.language === 'en' ? 'Potassium (K)' : 'ಪೊಟ್ಯಾಸಿಯಮ್ (K)'}
                    </label>
                    <span className="text-yellow-400 font-bold">{soilData.potassium} kg/ha</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="80"
                    value={soilData.potassium}
                    onChange={(e) => setSoilData({ ...soilData, potassium: e.target.value })}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-yellow-500"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>0 (Low)</span>
                    <span>40 (Medium)</span>
                    <span>80 (High)</span>
                  </div>
                </div>

                {/* pH */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-slate-300 font-medium">
                      {i18n.language === 'en' ? 'pH Level' : 'pH ಮಟ್ಟ'}
                    </label>
                    <span className="text-purple-400 font-bold">{pH}</span>
                  </div>
                  <input
                    type="range"
                    min="4"
                    max="9"
                    step="0.1"
                    value={pH}
                    onChange={(e) => setPH(e.target.value)}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>4 (Acidic)</span>
                    <span>6.5 (Neutral)</span>
                    <span>9 (Alkaline)</span>
                  </div>
                </div>

                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 flex items-start space-x-3">
                  <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-blue-300">
                    {i18n.language === 'en'
                      ? 'Adjust the sliders to match your soil test report values. Get soil tested for accurate recommendations.'
                      : 'ನಿಮ್ಮ ಮಣ್ಣಿನ ಪರೀಕ್ಷಾ ವರದಿ ಮೌಲ್ಯಗಳಿಗೆ ಹೊಂದಿಸಲು ಸ್ಲೈಡರ್‌ಗಳನ್ನು ಸರಿಹೊಂದಿಸಿ.'
                    }
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === 'climate' && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-slate-800/50 border border-green-500/20 rounded-xl p-6 space-y-6"
              >
                <h2 className="text-xl font-bold text-white mb-4">
                  {i18n.language === 'en' ? 'Climate Parameters' : 'ಹವಾಮಾನ ನಿಯತಾಂಕಗಳು'}
                </h2>

                {/* Temperature */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-slate-300 font-medium">
                      {i18n.language === 'en' ? 'Temperature' : 'ತಾಪಮಾನ'}
                    </label>
                    <span className="text-orange-400 font-bold">{climateData.temperature}°C</span>
                  </div>
                  <input
                    type="range"
                    min="8"
                    max="45"
                    value={climateData.temperature}
                    onChange={(e) => setClimateData({ ...climateData, temperature: e.target.value })}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>8°C (Cold)</span>
                    <span>26°C (Moderate)</span>
                    <span>45°C (Hot)</span>
                  </div>
                </div>

                {/* Humidity */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-slate-300 font-medium">
                      {i18n.language === 'en' ? 'Humidity' : 'ತೇವಾಂಶ'}
                    </label>
                    <span className="text-cyan-400 font-bold">{climateData.humidity}%</span>
                  </div>
                  <input
                    type="range"
                    min="14"
                    max="100"
                    value={climateData.humidity}
                    onChange={(e) => setClimateData({ ...climateData, humidity: e.target.value })}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>14% (Dry)</span>
                    <span>57% (Moderate)</span>
                    <span>100% (Humid)</span>
                  </div>
                </div>

                {/* Rainfall */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-slate-300 font-medium">
                      {i18n.language === 'en' ? 'Rainfall' : 'ಮಳೆ'}
                    </label>
                    <span className="text-blue-400 font-bold">{climateData.rainfall} mm</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="300"
                    value={climateData.rainfall}
                    onChange={(e) => setClimateData({ ...climateData, rainfall: e.target.value })}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>20mm (Low)</span>
                    <span>160mm (Medium)</span>
                    <span>300mm (High)</span>
                  </div>
                </div>

                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 flex items-start space-x-3">
                  <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-blue-300">
                    {i18n.language === 'en'
                      ? 'Use average values for your region. Check weather history for accurate rainfall data.'
                      : 'ನಿಮ್ಮ ಪ್ರದೇಶಕ್ಕೆ ಸರಾಸರಿ ಮೌಲ್ಯಗಳನ್ನು ಬಳಸಿ.'
                    }
                  </p>
                </div>
              </motion.div>
            )}

            {/* Get Recommendations Button */}
            <button
              onClick={handleGetRecommendations}
              disabled={loading}
              className="w-full mt-6 px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-green-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <Loader className="w-6 h-6 animate-spin" />
                  <span>{i18n.language === 'en' ? 'Analyzing...' : 'ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...'}</span>
                </>
              ) : (
                <>
                  <TrendingUp className="w-6 h-6" />
                  <span>{i18n.language === 'en' ? 'Get Recommendations' : 'ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ'}</span>
                </>
              )}
            </button>
          </div>

          {/* Results Section */}
          <div>
            {recommendations ? (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <div>
                    <div className="font-semibold text-green-400">
                      {i18n.language === 'en' ? 'Analysis Complete!' : 'ವಿಶ್ಲೇಷಣೆ ಪೂರ್ಣಗೊಂಡಿದೆ!'}
                    </div>
                    <div className="text-sm text-green-300">
                      {i18n.language === 'en'
                        ? 'Here are the top 3 crop recommendations'
                        : 'ಇಲ್ಲಿ ಉನ್ನತ 3 ಬೆಳೆ ಶಿಫಾರಸುಗಳಿವೆ'
                      }
                    </div>
                  </div>
                </div>

                {recommendations.map((crop, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-slate-800/50 border border-green-500/30 rounded-xl p-6 hover:border-green-500/50 transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          index === 0 ? 'bg-gradient-to-br from-yellow-400 to-orange-500' :
                          index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400' :
                          'bg-gradient-to-br from-orange-400 to-orange-600'
                        }`}>
                          <span className="text-2xl">{index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}</span>
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-white">{crop.crop}</h3>
                          <div className="flex items-center space-x-2 mt-1">
                            <div className="px-3 py-1 bg-green-500/20 border border-green-500/50 rounded-full text-green-400 text-sm font-semibold">
                              {crop.confidence}% Confidence
                            </div>
                            {crop.suitable && (
                              <CheckCircle className="w-5 h-5 text-green-400" />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-900/50 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <Calendar className="w-5 h-5 text-blue-400" />
                          <span className="text-sm text-slate-400">Season</span>
                        </div>
                        <div className="text-white font-semibold">{crop.season}</div>
                      </div>

                      <div className="bg-slate-900/50 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <Leaf className="w-5 h-5 text-green-400" />
                          <span className="text-sm text-slate-400">Duration</span>
                        </div>
                        <div className="text-white font-semibold">{crop.duration}</div>
                      </div>

                      <div className="bg-slate-900/50 rounded-lg p-4 col-span-2">
                        <div className="flex items-center space-x-2 mb-2">
                          <DollarSign className="w-5 h-5 text-yellow-400" />
                          <span className="text-sm text-slate-400">Profit Potential</span>
                        </div>
                        <div className="text-white font-semibold">{crop.profit}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="bg-slate-800/50 border border-green-500/20 rounded-xl p-12 text-center">
                <Sprout className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400 text-lg">
                  {i18n.language === 'en'
                    ? 'Enter soil and climate data, then click "Get Recommendations" to see AI-powered crop suggestions.'
                    : 'ಮಣ್ಣು ಮತ್ತು ಹವಾಮಾನ ದತ್ತಾಂಶವನ್ನು ನಮೂದಿಸಿ, ನಂತರ AI ಚಾಲಿತ ಬೆಳೆ ಸಲಹೆಗಳನ್ನು ನೋಡಲು "ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ" ಕ್ಲಿಕ್ ಮಾಡಿ.'
                  }
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}