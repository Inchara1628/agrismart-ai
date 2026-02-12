import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Leaf, TrendingUp, Award, Users, Plus } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import api from '../utils/api';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Toast from '../components/common/Toast';

const Sustainability = () => {
  const { user } = useAuth();
  const { t, i18n } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [monthlyData, setMonthlyData] = useState([]);
  const [tips, setTips] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [toast, setToast] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    type: '',
    name: '',
    description: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [sustainabilityRes, monthlyRes, tipsRes, leaderboardRes] = await Promise.all([
        api.get('/sustainability'),
        api.get('/sustainability/monthly'),
        api.get('/sustainability/tips'),
        api.get('/sustainability/leaderboard'),
      ]);

      setData(sustainabilityRes.data.data);
      setMonthlyData(monthlyRes.data.data);
      setTips(tipsRes.data.data);
      setLeaderboard(leaderboardRes.data.data);
    } catch (error) {
      setToast({ type: 'error', message: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleAddPractice = async (e) => {
    e.preventDefault();

    if (!formData.type || !formData.name) {
      setToast({ type: 'error', message: 'Please fill all required fields' });
      return;
    }

    try {
      setLoading(true);
      const response = await api.post('/sustainability/practice', formData);
      setToast({ type: 'success', message: `Practice added! +${response.data.pointsEarned} points` });
      setShowAddModal(false);
      setFormData({ type: '', name: '', description: '' });
      fetchData();
    } catch (error) {
      setToast({ type: 'error', message: error.message });
    } finally {
      setLoading(false);
    }
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'expert': return '#a855f7';
      case 'advanced': return '#00ff88';
      case 'intermediate': return '#00d4ff';
      default: return '#fbbf24';
    }
  };

  const chartData = monthlyData.map(m => ({
    month: new Date(m.month).toLocaleDateString('en-US', { month: 'short' }),
    carbonSaved: m.totalCarbonSaved,
    practices: m.practicesCount,
  }));

  if (loading && !data) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-400">Loading sustainability data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">{t('sustainability.title')}</h1>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="mr-2" size={20} />
          {t('sustainability.addPractice')}
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card neon className="bg-gradient-to-br from-primary/20 to-transparent">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400 mb-1">{t('sustainability.totalCarbon')}</p>
              <p className="text-3xl font-bold text-primary">{data?.totalCarbonSaved || 0}</p>
              <p className="text-xs text-gray-500">kg CO₂</p>
            </div>
            <Leaf className="text-primary" size={48} />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-secondary/20 to-transparent">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400 mb-1">{t('sustainability.practices')}</p>
              <p className="text-3xl font-bold text-secondary">{data?.practices?.length || 0}</p>
              <p className="text-xs text-gray-500">{t('sustainability.total')}</p>
            </div>
            <TrendingUp className="text-secondary" size={48} />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-warning/20 to-transparent">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400 mb-1">{t('sustainability.level')}</p>
              <p className="text-2xl font-bold capitalize" style={{ color: getLevelColor(data?.level) }}>
                {data?.level || 'Beginner'}
              </p>
            </div>
            <Award className="text-warning" size={48} />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500/20 to-transparent">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400 mb-1">{t('sustainability.badges')}</p>
              <p className="text-3xl font-bold text-purple-400">{data?.badges?.length || 0}</p>
              <p className="text-xs text-gray-500">{t('sustainability.earned')}</p>
            </div>
            <Award className="text-purple-400" size={48} />
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Chart */}
        <Card className="lg:col-span-2">
          <h3 className="text-xl font-bold mb-6">{t('sustainability.monthlySavings')}</h3>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2f4a" />
                <XAxis dataKey="month" stroke="#ffffff" />
                <YAxis stroke="#ffffff" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1f3a',
                    border: '1px solid #00ff88',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="carbonSaved"
                  stroke="#00ff88"
                  strokeWidth={3}
                  name={t('sustainability.carbonSaved')}
                  dot={{ fill: '#00ff88', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center py-12 text-gray-400">
              <Leaf className="mx-auto mb-4" size={64} />
              <p>{t('sustainability.noPractices')}</p>
            </div>
          )}
        </Card>

        {/* Badges */}
        <Card>
          <h3 className="text-xl font-bold mb-4">{t('sustainability.myBadges')}</h3>
          {data?.badges && data.badges.length > 0 ? (
            <div className="space-y-3">
              {data.badges.map((badge, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-lg p-4 flex items-center gap-3"
                >
                  <span className="text-4xl">{badge.icon}</span>
                  <div>
                    <p className="font-bold">{badge.name}</p>
                    <p className="text-xs text-gray-400">
                      {new Date(badge.earnedAt).toLocaleDateString()}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-400">
              <Award className="mx-auto mb-2" size={48} />
              <p className="text-sm">{t('sustainability.noBadges')}</p>
            </div>
          )}
        </Card>
      </div>

      {/* Recent Practices */}
      {data?.practices && data.practices.length > 0 && (
        <Card className="mb-8">
          <h3 className="text-xl font-bold mb-4">{t('sustainability.recentPractices')}</h3>
          <div className="space-y-3">
            {data.practices.slice(-5).reverse().map((practice, index) => (
              <div key={index} className="glass rounded-lg p-4 flex items-center justify-between">
                <div>
                  <p className="font-bold">{practice.name}</p>
                  <p className="text-sm text-gray-400">{practice.description}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(practice.date).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary">{practice.carbonSaved}</p>
                  <p className="text-xs text-gray-400">kg CO₂</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Tips */}
      <Card className="mb-8">
        <h3 className="text-xl font-bold mb-4">{t('sustainability.ecoTips')}</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tips.map((tip) => (
            <div key={tip.id} className="glass rounded-lg p-4 hover:border-primary transition-all cursor-pointer">
              <div className="text-4xl mb-3">{tip.icon}</div>
              <h4 className="font-bold mb-2">{i18n.language === 'kn' ? tip.titleKn : tip.title}</h4>
              <p className="text-sm text-gray-400 mb-3">
                {i18n.language === 'kn' ? tip.descriptionKn : tip.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs px-2 py-1 rounded-full bg-primary/20 text-primary">
                  {tip.difficulty}
                </span>
                <span className="text-sm font-bold text-primary">+{tip.carbonSavings} kg CO₂</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Leaderboard */}
      <Card>
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Users size={24} />
          {t('sustainability.leaderboard')}
        </h3>
        <div className="space-y-2">
          {leaderboard.map((item, index) => (
            <div
              key={index}
              className={`glass rounded-lg p-4 flex items-center justify-between ${
                index < 3 ? 'border-2 border-warning' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    index === 0 ? 'bg-yellow-500 text-black' :
                    index === 1 ? 'bg-gray-400 text-black' :
                    index === 2 ? 'bg-amber-700 text-white' :
                    'bg-gray-700 text-white'
                  }`}
                >
                  {item.rank}
                </div>
                <div>
                  <p className="font-bold">{item.name}</p>
                  <p className="text-sm text-gray-400">{item.farmName}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-primary">{item.carbonSaved}</p>
                <p className="text-xs text-gray-400">kg CO₂ • {item.badges} badges</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Add Practice Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-dark border border-primary rounded-lg p-6 max-w-md w-full"
          >
            <h3 className="text-2xl font-bold mb-4">{t('sustainability.addPractice')}</h3>
            <form onSubmit={handleAddPractice} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t('sustainability.practiceType')} *
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="input-neon w-full"
                  required
                >
                  <option value="">Select Type</option>
                  <option value="organic">🌱 Organic Farming</option>
                  <option value="water_conservation">💧 Water Conservation</option>
                  <option value="renewable_energy">☀️ Renewable Energy</option>
                  <option value="no_till">🚜 No-Till Farming</option>
                  <option value="crop_rotation">🔄 Crop Rotation</option>
                  <option value="composting">♻️ Composting</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  {t('sustainability.practiceName')} *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-neon w-full"
                  placeholder="e.g., Installed drip irrigation"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  {t('sustainability.description')}
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input-neon w-full"
                  rows="3"
                  placeholder="Optional details..."
                />
              </div>

              <div className="flex gap-3">
                <Button type="submit" loading={loading} className="flex-1">
                  {t('sustainability.add')}
                </Button>
                <Button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 bg-gray-700 hover:bg-gray-600"
                >
                  {t('common.cancel')}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default Sustainability;