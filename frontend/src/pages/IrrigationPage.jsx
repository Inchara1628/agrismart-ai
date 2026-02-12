import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Droplets, Calendar, CheckCircle } from 'lucide-react';

import api from '../utils/api';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Toast from '../components/common/Toast';
import { MAIN_CROPS, SOIL_TYPES } from '../utils/constants';

const IrrigationPage = () => {
  const { user } = useAuth();
  const { t } = useTranslation();

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [schedule, setSchedule] = useState([]);
  const [toast, setToast] = useState(null);

  const [formData, setFormData] = useState({
    cropType: '',
    farmSize: '',
    soilType: user?.soilType || '',
  });

  useEffect(() => {
    fetchSchedule();
  }, []);

  const fetchSchedule = async () => {
    try {
      const response = await api.get('/irrigation/schedule');
      setSchedule(response.data.data || []);
    } catch (error) {
      console.error('Fetch schedule error:', error);
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleCalculate = async () => {
    if (!formData.cropType || !formData.farmSize || !formData.soilType) {
      setToast({ type: 'error', message: 'Please fill all fields' });
      return;
    }

    try {
      setLoading(true);
      const response = await api.post('/irrigation/calculate', formData);

      // result is the IrrigationLog document
      setResult(response.data.data);

      setToast({
        type: 'success',
        message: `Calculation complete! +${response.data.pointsEarned} points`,
      });

      fetchSchedule();
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        'Error calculating irrigation';
      setToast({ type: 'error', message: msg });
    } finally {
      setLoading(false);
    }
  };

  const handleMarkComplete = async (id) => {
    try {
      const response = await api.put(`/irrigation/${id}/complete`);
      setToast({
        type: 'success',
        message: `+${response.data.pointsEarned} points earned!`,
      });
      fetchSchedule();
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        'Error marking irrigation as complete';
      setToast({ type: 'error', message: msg });
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">
        {t('irrigation.irrigationPlanner')}
      </h1>

      {/* Calculator */}
      <Card className="mb-8" neon>
        <h2 className="text-2xl font-bold mb-6">
          {t('irrigation.irrigationCalculator')}
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              {t('irrigation.selectCrop')} *
            </label>
            <select
              name="cropType"
              value={formData.cropType}
              onChange={handleChange}
              className="input-neon w-full"
            >
              <option value="">Select Crop</option>
              {MAIN_CROPS.map((crop) => (
                <option key={crop} value={crop}>
                  {crop}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              {t('irrigation.enterFarmSize')} (acres) *
            </label>
            <input
              type="number"
              name="farmSize"
              value={formData.farmSize}
              onChange={handleChange}
              placeholder="5"
              className="input-neon w-full"
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              {t('irrigation.selectSoil')} *
            </label>
            <select
              name="soilType"
              value={formData.soilType}
              onChange={handleChange}
              className="input-neon w-full"
            >
              <option value="">Select Soil</option>
              {SOIL_TYPES.map((soil) => (
                <option key={soil.value} value={soil.value}>
                  {soil.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Button onClick={handleCalculate} loading={loading} className="w-full">
          <Droplets className="mr-2" size={20} />
          {t('irrigation.calculateIrrigation')}
        </Button>
      </Card>

      {/* Results */}
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6 mb-8"
        >
          {/* Decision Card */}
          <Card
            className={`text-center ${
              result.irrigationRecommended
                ? 'border-primary'
                : 'border-secondary'
            }`}
            neon
          >
            <h3
              className={`text-4xl font-bold mb-4 ${
                result.irrigationRecommended
                  ? 'text-primary'
                  : 'text-secondary'
              }`}
            >
              {result.irrigationRecommended
                ? t('irrigation.irrigateToday')
                : t('irrigation.skipIrrigation')}
            </h3>
            <p className="text-lg text-gray-400 mb-6">{result.reason}</p>

            {result.irrigationRecommended && (
              <>
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="glass rounded-lg p-6">
                    <Droplets
                      className="text-primary mx-auto mb-3"
                      size={40}
                    />
                    <p className="text-4xl font-bold text-primary mb-2">
                      {result.waterNeeded.toLocaleString()}
                    </p>
                    <p className="text-gray-400">
                      {t('irrigation.liters')} Total
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                      ({result.waterPerAcre.toLocaleString()} L/acre)
                    </p>
                  </div>

                  <div className="glass rounded-lg p-6">
                    <p className="text-4xl font-bold text-warning mb-2">
                      ₹{result.cost.estimated}
                    </p>
                    <p className="text-gray-400">
                      {t('irrigation.costEstimate')}
                    </p>
                    <p className="text-sm text-gray-500 mt-2">(Electricity)</p>
                  </div>
                </div>

                <div className="glass rounded-lg p-4 mb-6">
                  <p className="text-sm text-gray-400 mb-1">
                    {t('irrigation.bestTime')}
                  </p>
                  <p className="font-bold">{result.bestTime}</p>
                </div>

                {/* Drip vs Flood */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="glass rounded-lg p-4 border-2 border-primary">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-primary">
                        {t('irrigation.dripIrrigation')}
                      </span>
                      <span className="text-xs bg-primary/20 px-2 py-1 rounded">
                        {t('irrigation.efficient')}
                      </span>
                    </div>
                    <p className="text-2xl font-bold mb-1">
                      {(result.waterNeeded * 0.5).toLocaleString()}L
                    </p>
                    <p className="text-sm text-gray-400 mb-2">
                      50% {t('irrigation.waterSaving')}
                    </p>
                    <p className="text-lg font-bold text-primary">
                      ₹{result.cost.dripCost}
                    </p>
                  </div>

                  <div className="glass rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold">
                        {t('irrigation.floodIrrigation')}
                      </span>
                      <span className="text-xs bg-gray-700 px-2 py-1 rounded">
                        {t('irrigation.traditional')}
                      </span>
                    </div>
                    <p className="text-2xl font-bold mb-1">
                      {result.waterNeeded.toLocaleString()}L
                    </p>
                    <p className="text-sm text-gray-400 mb-2">100% water</p>
                    <p className="text-lg font-bold">
                      ₹{result.cost.floodCost}
                    </p>
                  </div>
                </div>
              </>
            )}
          </Card>

          {/* Forecast Preview */}
          {result.weatherData?.forecast?.length > 0 && (
            <Card>
              <h3 className="text-xl font-bold mb-4">
                3-Day Weather Forecast
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {result.weatherData.forecast.map((day, index) => (
                  <div
                    key={index}
                    className="glass rounded-lg p-4 text-center"
                  >
                    <p className="font-bold mb-2">
                      {new Date(day.date).toLocaleDateString('en-US', {
                        weekday: 'short',
                      })}
                    </p>
                    <p className="text-2xl mb-2">{day.temp}°C</p>
                    <p className="text-sm text-gray-400">
                      💧 {day.precipitation}%
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </motion.div>
      )}

      {/* Schedule */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Calendar className="text-primary" size={24} />
            <h3 className="text-2xl font-bold">
              {t('irrigation.irrigationSchedule')}
            </h3>
          </div>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-7 gap-4">
          {schedule.map((log, index) => (
            <motion.div
              key={log._id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className={`glass rounded-lg p-4 text-center ${
                log.completed ? 'opacity-50' : ''
              }`}
            >
              <p className="text-sm font-bold mb-2">
                {new Date(log.scheduledDate).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}
              </p>
              <div className="text-3xl mb-2">
                {log.irrigationRecommended ? '💧' : '⏭️'}
              </div>
              <div
                className={`text-xs px-2 py-1 rounded-full mb-3 ${
                  log.completed
                    ? 'bg-gray-700 text-gray-400'
                    : log.irrigationRecommended
                    ? 'bg-primary/20 text-primary'
                    : 'bg-secondary/20 text-secondary'
                }`}
              >
                {log.completed
                  ? t('irrigation.completed')
                  : log.irrigationRecommended
                  ? t('irrigation.irrigate')
                  : t('irrigation.skip')}
              </div>
              {!log.completed && log.irrigationRecommended && (
                <button
                  onClick={() => handleMarkComplete(log._id)}
                  className="text-xs text-primary hover:underline"
                >
                  <CheckCircle size={14} className="inline mr-1" />
                  {t('irrigation.markComplete')}
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Water Saving Tips */}
      <Card className="mt-8">
        <h3 className="text-2xl font-bold mb-4">
          {t('irrigation.waterSavingTips')}
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            {
              icon: '💧',
              title: 'Use Drip Irrigation',
              desc: 'Save up to 50% water compared to flood irrigation',
            },
            {
              icon: '⏰',
              title: 'Irrigate Early Morning',
              desc: 'Reduce water loss due to evaporation',
            },
            {
              icon: '🌱',
              title: 'Mulching',
              desc: 'Cover soil to retain moisture and reduce watering needs',
            },
            {
              icon: '📊',
              title: 'Monitor Soil Moisture',
              desc: 'Avoid over-watering by checking soil moisture',
            },
          ].map((tip, index) => (
            <div
              key={index}
              className="glass rounded-lg p-4 flex items-start gap-3"
            >
              <span className="text-3xl">{tip.icon}</span>
              <div>
                <p className="font-bold mb-1">{tip.title}</p>
                <p className="text-sm text-gray-400">{tip.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default IrrigationPage;
