import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Beaker, TrendingUp, Leaf, FileText } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import api from '../utils/api';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import Toast from '../components/common/Toast';
import { SOIL_TYPES, MAIN_CROPS } from '../utils/constants';

const SoilAnalysisPage = () => {
  const { user } = useAuth();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [toast, setToast] = useState(null);
  const [activeTab, setActiveTab] = useState('organic');
  const [formData, setFormData] = useState({
    nitrogen: 50,
    phosphorus: 50,
    potassium: 50,
    ph: 6.5,
    soilType: user?.soilType || '',
    cropType: '',
  });

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await api.get('/soil/history');
      setHistory(response.data.data);
    } catch (error) {
      console.error('Fetch history error:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: parseFloat(value) || value });
  };

  const handleAnalyze = async () => {
    if (!formData.soilType || !formData.cropType) {
      setToast({ type: 'error', message: 'Please select soil type and crop type' });
      return;
    }

    try {
      setLoading(true);
      const response = await api.post('/soil/analyze', formData);
      setResult(response.data.data);
      setToast({ type: 'success', message: `Analysis complete! +${response.data.pointsEarned} points` });
      fetchHistory();
    } catch (error) {
      setToast({ type: 'error', message: error.message });
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 81) return '#00ff88';
    if (score >= 61) return '#00d4ff';
    if (score >= 41) return '#ff6b35';
    return '#ff0080';
  };

  const getScoreLevel = (score) => {
    if (score >= 81) return t('soil.excellent');
    if (score >= 61) return t('soil.good');
    if (score >= 41) return t('soil.fair');
    return t('soil.poor');
  };

  const getNutrientColor = (value) => {
    if (value < 40) return 'text-red-500';
    if (value < 70) return 'text-warning';
    return 'text-primary';
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">{t('soil.soilAnalysis')}</h1>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Input Form */}
        <Card className="lg:col-span-1" neon>
          <h2 className="text-xl font-bold mb-6">{t('soil.soilTest')}</h2>

          <div className="space-y-6">
            {/* NPK Sliders */}
            <div>
              <label className="block text-sm font-medium mb-2">
                {t('soil.nitrogen')}: <span className={`font-bold ${getNutrientColor(formData.nitrogen)}`}>{formData.nitrogen}</span>
              </label>
              <input
                type="range"
                name="nitrogen"
                min="0"
                max="100"
                value={formData.nitrogen}
                onChange={handleChange}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0</span>
                <span>50</span>
                <span>100</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                {t('soil.phosphorus')}: <span className={`font-bold ${getNutrientColor(formData.phosphorus)}`}>{formData.phosphorus}</span>
              </label>
              <input
                type="range"
                name="phosphorus"
                min="0"
                max="100"
                value={formData.phosphorus}
                onChange={handleChange}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0</span>
                <span>50</span>
                <span>100</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                {t('soil.potassium')}: <span className={`font-bold ${getNutrientColor(formData.potassium)}`}>{formData.potassium}</span>
              </label>
              <input
                type="range"
                name="potassium"
                min="0"
                max="100"
                value={formData.potassium}
                onChange={handleChange}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0</span>
                <span>50</span>
                <span>100</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                {t('soil.phLevel')}: <span className="font-bold text-secondary">{formData.ph}</span>
              </label>
              <input
                type="range"
                name="ph"
                min="4"
                max="9"
                step="0.1"
                value={formData.ph}
                onChange={handleChange}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>4 (Acidic)</span>
                <span>7</span>
                <span>9 (Alkaline)</span>
              </div>
            </div>

            {/* Dropdowns */}
            <div>
              <label className="block text-sm font-medium mb-2">{t('auth.soilType')} *</label>
              <select
                name="soilType"
                value={formData.soilType}
                onChange={handleChange}
                className="input-neon w-full"
              >
                <option value="">Select Soil Type</option>
                {SOIL_TYPES.map(soil => (
                  <option key={soil.value} value={soil.value}>{soil.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">{t('auth.mainCrop')} *</label>
              <select
                name="cropType"
                value={formData.cropType}
                onChange={handleChange}
                className="input-neon w-full"
              >
                <option value="">Select Crop</option>
                {MAIN_CROPS.map(crop => (
                  <option key={crop} value={crop}>{crop}</option>
                ))}
              </select>
            </div>

            <div className="bg-secondary/10 border border-secondary/30 rounded-lg p-3">
              <p className="text-xs text-gray-400">
                💡 Don't know your NPK values? Get a <span className="text-secondary font-bold">FREE Soil Health Card</span> from your local agriculture office.
              </p>
            </div>

            <Button onClick={handleAnalyze} loading={loading} className="w-full">
              <Beaker className="mr-2" size={20} />
              {t('soil.analyzeSoil')}
            </Button>
          </div>
        </Card>

        {/* Results */}
        <div className="lg:col-span-2 space-y-6">
          {result ? (
            <>
              {/* Health Score Gauge */}
              <Card neon>
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-6">{t('soil.soilHealth')}</h3>
                  
                  {/* Circular Gauge */}
                  <div className="relative inline-block mb-6">
                    <svg width="200" height="200">
                      <circle
                        cx="100"
                        cy="100"
                        r="80"
                        fill="none"
                        stroke="#2a2f4a"
                        strokeWidth="20"
                      />
                      <circle
                        cx="100"
                        cy="100"
                        r="80"
                        fill="none"
                        stroke={getScoreColor(result.healthScore)}
                        strokeWidth="20"
                        strokeDasharray={`${(result.healthScore / 100) * 502.4} 502.4`}
                        strokeLinecap="round"
                        transform="rotate(-90 100 100)"
                        style={{
                          filter: `drop-shadow(0 0 10px ${getScoreColor(result.healthScore)})`,
                        }}
                      />
                      <text
                        x="100"
                        y="100"
                        textAnchor="middle"
                        dy=".3em"
                        fontSize="48"
                        fontWeight="bold"
                        fill={getScoreColor(result.healthScore)}
                      >
                        {result.healthScore}
                      </text>
                    </svg>
                  </div>

                  <div className={`text-2xl font-bold mb-2`} style={{ color: getScoreColor(result.healthScore) }}>
                    {getScoreLevel(result.healthScore)} {t('soil.soilHealth')}
                  </div>
                  <p className="text-gray-400">for {result.cropType} cultivation</p>
                </div>

                {/* Individual Scores */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                  <div className="text-center p-4 glass rounded-lg">
                    <p className="text-sm text-gray-400 mb-1">N</p>
                    <p className="text-2xl font-bold">{result.scores.nitrogenScore}</p>
                  </div>
                  <div className="text-center p-4 glass rounded-lg">
                    <p className="text-sm text-gray-400 mb-1">P</p>
                    <p className="text-2xl font-bold">{result.scores.phosphorusScore}</p>
                  </div>
                  <div className="text-center p-4 glass rounded-lg">
                    <p className="text-sm text-gray-400 mb-1">K</p>
                    <p className="text-2xl font-bold">{result.scores.potassiumScore}</p>
                  </div>
                  <div className="text-center p-4 glass rounded-lg">
                    <p className="text-sm text-gray-400 mb-1">pH</p>
                    <p className="text-2xl font-bold">{result.scores.phScore}</p>
                  </div>
                </div>
              </Card>

              {/* Composition Chart */}
              <Card>
                <h3 className="text-xl font-bold mb-6">{t('soil.soilComposition')}</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart
                    data={[
                      { nutrient: 'N', current: result.soilData.nitrogen, optimal: 80 },
                      { nutrient: 'P', current: result.soilData.phosphorus, optimal: 50 },
                      { nutrient: 'K', current: result.soilData.potassium, optimal: 50 },
                      { nutrient: 'pH', current: result.soilData.ph * 10, optimal: 65 },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a2f4a" />
                    <XAxis dataKey="nutrient" stroke="#ffffff" />
                    <YAxis stroke="#ffffff" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1a1f3a',
                        border: '1px solid #00ff88',
                        borderRadius: '8px',
                      }}
                    />
                    <Legend />
                    <Bar dataKey="current" fill="#00ff88" name={t('soil.current')} />
                    <Bar dataKey="optimal" fill="#00d4ff" opacity={0.5} name={t('soil.optimal')} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              {/* Deficiencies */}
              {result.deficiencies.length > 0 && (
                <Card>
                  <h3 className="text-xl font-bold mb-4">{t('soil.deficiencies')}</h3>
                  <div className="space-y-3">
                    {result.deficiencies.map((def, index) => (
                      <div
                        key={index}
                        className={`p-4 rounded-lg border-2 ${
                          def.severity === 'High' ? 'bg-red-500/10 border-red-500' : 'bg-warning/10 border-warning'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span className="text-2xl">⚠️</span>
                          <div>
                            <p className="font-bold">{def.nutrient} {t('soil.deficiency')}</p>
                            <p className="text-sm text-gray-400 mt-1">{def.message}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {/* Recommendations */}
              <Card>
                <div className="flex gap-4 mb-6 border-b border-gray-700 pb-2">
                  <button
                    onClick={() => setActiveTab('organic')}
                    className={`px-4 py-2 font-bold transition-all ${
                      activeTab === 'organic'
                        ? 'text-primary border-b-2 border-primary'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    🌿 {t('soil.organicSolutions')}
                  </button>
                  <button
                    onClick={() => setActiveTab('chemical')}
                    className={`px-4 py-2 font-bold transition-all ${
                      activeTab === 'chemical'
                        ? 'text-secondary border-b-2 border-secondary'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    🧪 {t('soil.chemicalAlternatives')}
                  </button>
                </div>

                {activeTab === 'organic' && (
                  <div className="space-y-4">
                    <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 mb-4">
                      <p className="text-primary font-bold mb-1">✓ Recommended Priority</p>
                      <p className="text-sm text-gray-400">
                        Organic solutions improve soil health, are environment-friendly, and provide long-lasting benefits.
                      </p>
                    </div>

                    {result.recommendations.organic.fertilizers.map((fert, index) => (
                      <div key={index} className="glass rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="font-bold text-lg">{fert.name}</h4>
                          <span className="text-primary font-bold">₹{fert.cost}</span>
                        </div>
                        <div className="space-y-2 text-sm">
                          <p>
                            <span className="text-gray-400">{t('soil.quantity')}:</span>{' '}
                            <span className="font-bold">{fert.quantity}</span>
                          </p>
                          <p>
                            <span className="text-gray-400">{t('soil.application')}:</span>{' '}
                            {fert.application}
                          </p>
                          <p>
                            <span className="text-gray-400">{t('soil.benefits')}:</span>{' '}
                            {fert.benefits}
                          </p>
                        </div>
                      </div>
                    ))}

                    {result.recommendations.organic.amendments.map((amend, index) => (
                      <div key={index} className="glass rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="font-bold text-lg">{amend.name}</h4>
                          <span className="text-primary font-bold">₹{amend.cost}</span>
                        </div>
                        <div className="space-y-2 text-sm">
                          <p>
                            <span className="text-gray-400">{t('soil.quantity')}:</span>{' '}
                            <span className="font-bold">{amend.quantity}</span>
                          </p>
                          <p>
                            <span className="text-gray-400">Purpose:</span> {amend.purpose}
                          </p>
                        </div>
                      </div>
                    ))}

                    <div className="glass rounded-lg p-4 bg-primary/5">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-lg">{t('soil.totalCost')}</span>
                        <span className="text-2xl font-bold text-primary">
                          ₹{result.recommendations.organic.totalCost}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'chemical' && (
                  <div className="space-y-4">
                    <div className="bg-warning/10 border border-warning/30 rounded-lg p-4 mb-4">
                      <p className="text-warning font-bold mb-1">⚡ Alternative Option</p>
                      <p className="text-sm text-gray-400">
                        Chemical fertilizers provide quick results but should be used with proper safety measures.
                      </p>
                    </div>

                    {result.recommendations.chemical.fertilizers.map((fert, index) => (
                      <div key={index} className="glass rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="font-bold text-lg">{fert.name}</h4>
                          <span className="text-secondary font-bold">₹{fert.cost}</span>
                        </div>
                        <div className="space-y-2 text-sm">
                          <p>
                            <span className="text-gray-400">{t('soil.quantity')}:</span>{' '}
                            <span className="font-bold">{fert.quantity}</span>
                          </p>
                          <p>
                            <span className="text-gray-400">{t('soil.application')}:</span>{' '}
                            {fert.application}
                          </p>
                          <p>
                            <span className="text-gray-400">{t('soil.timing')}:</span>{' '}
                            {fert.timing}
                          </p>
                          <p className="text-red-400">
                            <span className="text-gray-400">{t('soil.safety')}:</span>{' '}
                            {fert.safety}
                          </p>
                        </div>
                      </div>
                    ))}

                    <div className="glass rounded-lg p-4 bg-secondary/5">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-lg">{t('soil.totalCost')}</span>
                        <span className="text-2xl font-bold text-secondary">
                          ₹{result.recommendations.chemical.totalCost}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            </>
          ) : (
            <Card>
              <div className="text-center py-12">
                <Beaker className="text-gray-600 mx-auto mb-4" size={64} />
                <p className="text-gray-400 text-lg">
                  Enter your soil parameters and click "Analyze Soil" to get recommendations
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* History */}
      {history.length > 0 && (
        <Card>
          <h3 className="text-xl font-bold mb-4">{t('soil.testHistory')}</h3>
          <div className="space-y-3">
            {history.slice(0, 5).map((test) => (
              <div key={test._id} className="glass rounded-lg p-4 flex items-center justify-between">
                <div>
                  <p className="font-bold">{test.cropType}</p>
                  <p className="text-sm text-gray-400">
                    {new Date(test.testDate).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold" style={{ color: getScoreColor(test.healthScore) }}>
                    {test.healthScore}
                  </p>
                  <p className="text-xs text-gray-400">{test.scoreLevel}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default SoilAnalysisPage;