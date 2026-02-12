import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, DollarSign, Calendar } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import api from '../utils/api';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Toast from '../components/common/Toast';

const Market = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [allPrices, setAllPrices] = useState([]);
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [cropData, setCropData] = useState(null);
  const [bestTime, setBestTime] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchAllPrices();
  }, []);

  useEffect(() => {
    if (selectedCrop) {
      fetchCropData(selectedCrop);
    }
  }, [selectedCrop]);

  const fetchAllPrices = async () => {
    try {
      setLoading(true);
      const response = await api.get('/market');
      setAllPrices(response.data.data);
      if (response.data.data.length > 0) {
        setSelectedCrop(response.data.data[0].crop);
      }
    } catch (error) {
      setToast({ type: 'error', message: error.message });
    } finally {
      setLoading(false);
    }
  };

  const fetchCropData = async (crop) => {
    try {
      setLoading(true);
      const [dataRes, bestTimeRes] = await Promise.all([
        api.get(`/market/${crop}`),
        api.get(`/market/${crop}/best-time`),
      ]);
      setCropData(dataRes.data.data);
      setBestTime(bestTimeRes.data.data);
    } catch (error) {
      setToast({ type: 'error', message: error.message });
    } finally {
      setLoading(false);
    }
  };

  const getTrendIcon = (trend) => {
    if (trend === 'rising') return <TrendingUp className="text-primary" size={20} />;
    if (trend === 'falling') return <TrendingDown className="text-red-500" size={20} />;
    return <Minus className="text-gray-400" size={20} />;
  };

  const getTrendColor = (trend) => {
    if (trend === 'rising') return 'text-primary';
    if (trend === 'falling') return 'text-red-500';
    return 'text-gray-400';
  };

  const chartData = cropData?.prices.map(p => ({
    date: new Date(p.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    price: p.price,
  })) || [];

  const predictionData = cropData?.predictions.map(p => ({
    date: new Date(p.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    price: p.predictedPrice,
    confidence: p.confidence,
  })) || [];

  const combinedChartData = [
    ...chartData.slice(-7),
    ...predictionData,
  ];

  if (loading && !selectedCrop) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-400">Loading market data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">{t('market.title')}</h1>

      {/* Crop Selector */}
      <div className="mb-8 overflow-x-auto">
        <div className="flex gap-3 pb-2">
          {allPrices.map((crop) => (
            <button
              key={crop.crop}
              onClick={() => setSelectedCrop(crop.crop)}
              className={`px-4 py-3 rounded-lg font-medium whitespace-nowrap transition-all ${
                selectedCrop === crop.crop
                  ? 'bg-primary text-dark border-2 border-primary'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700 border-2 border-transparent'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="font-bold">{crop.crop}</span>
                {getTrendIcon(crop.trend)}
              </div>
              <div className="text-xs mt-1">₹{crop.currentPrice}/q</div>
            </button>
          ))}
        </div>
      </div>

      {cropData && (
        <>
          {/* Current Price & Best Time */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card neon className="bg-gradient-to-br from-primary/20 to-transparent">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">{t('market.currentPrice')}</h3>
                {getTrendIcon(cropData.trend)}
              </div>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-5xl font-bold text-primary">
                  ₹{cropData.prices[cropData.prices.length - 1].price}
                </span>
                <span className="text-gray-400">/quintal</span>
              </div>
              <div className={`text-lg font-bold ${getTrendColor(cropData.trend)}`}>
                {cropData.changePercent > 0 ? '+' : ''}
                {cropData.changePercent}% {t('market.thisMonth')}
              </div>
              <p className="text-xs text-gray-500 mt-2">
                {t('market.lastUpdated')}: {new Date(cropData.lastUpdated).toLocaleString()}
              </p>
            </Card>

            {bestTime && (
              <Card className="bg-gradient-to-br from-secondary/20 to-transparent">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="text-secondary" size={24} />
                  <h3 className="text-xl font-bold">{t('market.bestSellingTime')}</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-400">{t('market.recommendedDate')}</p>
                    <p className="text-2xl font-bold text-secondary">
                      {new Date(bestTime.bestSellingDate).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">{t('market.expectedPrice')}</p>
                    <p className="text-2xl font-bold">₹{bestTime.bestSellingPrice}/q</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">{t('market.potentialGain')}</p>
                    <p className="text-2xl font-bold text-primary">{bestTime.potentialGain}</p>
                  </div>
                  <div className="bg-secondary/10 border border-secondary/30 rounded-lg p-3 mt-4">
                    <p className="text-sm font-bold text-secondary mb-1">💡 {t('market.advice')}</p>
                    <p className="text-sm">{bestTime.advice}</p>
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Price Chart */}
          <Card className="mb-8">
            <h3 className="text-xl font-bold mb-6">{t('market.priceHistory')} & {t('market.forecast')}</h3>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={combinedChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2f4a" />
                <XAxis dataKey="date" stroke="#ffffff" />
                <YAxis stroke="#ffffff" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1f3a',
                    border: '1px solid #a855f7',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="price"
                  stroke="#a855f7"
                  strokeWidth={3}
                  name={t('market.price')}
                  dot={{ fill: '#a855f7', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 flex items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-primary rounded"></div>
                <span>{t('market.historical')}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-secondary rounded"></div>
                <span>{t('market.predicted')}</span>
              </div>
            </div>
          </Card>

          {/* 7-Day Forecast */}
          <Card>
            <h3 className="text-xl font-bold mb-4">{t('market.weekForecast')}</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {cropData.predictions.slice(0, 7).map((pred, index) => (
                <div key={index} className="glass rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-400 mb-2">
                    {new Date(pred.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                  </p>
                  <p className="text-2xl font-bold text-primary mb-1">₹{pred.predictedPrice}</p>
                  <p className="text-xs text-gray-500">{pred.confidence}% {t('market.confidence')}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Market Info */}
          <Card className="mt-6">
            <h3 className="text-xl font-bold mb-4">{t('market.marketInfo')}</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="glass rounded-lg p-4">
                <p className="text-sm text-gray-400 mb-1">{t('market.market')}</p>
                <p className="font-bold">{cropData.prices[0].market}</p>
              </div>
              <div className="glass rounded-lg p-4">
                <p className="text-sm text-gray-400 mb-1">{t('market.state')}</p>
                <p className="font-bold">{cropData.prices[0].state}</p>
              </div>
              <div className="glass rounded-lg p-4">
                <p className="text-sm text-gray-400 mb-1">{t('market.trend')}</p>
                <div className="flex items-center gap-2">
                  {getTrendIcon(cropData.trend)}
                  <p className={`font-bold capitalize ${getTrendColor(cropData.trend)}`}>
                    {cropData.trend}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </>
      )}

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default Market;