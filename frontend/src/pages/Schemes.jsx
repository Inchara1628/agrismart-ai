import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FileText, CheckCircle, XCircle, ExternalLink, Filter } from 'lucide-react';
import api from '../utils/api';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Toast from '../components/common/Toast';

const Schemes = () => {
  const { user } = useAuth();
  const { t, i18n } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [schemes, setSchemes] = useState([]);
  const [filteredSchemes, setFilteredSchemes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [toast, setToast] = useState(null);
  const [checkingEligibility, setCheckingEligibility] = useState(null);
  const [showEligibilityModal, setShowEligibilityModal] = useState(false);
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [eligibilityForm, setEligibilityForm] = useState({
    landSize: user?.landSize || '',
    cropType: user?.mainCrop || '',
    annualIncome: '',
  });
  const [eligibilityResult, setEligibilityResult] = useState(null);

  const categories = [
    { value: 'all', label: 'All Schemes', icon: '📋' },
    { value: 'loan', label: 'Loans', icon: '💰' },
    { value: 'subsidy', label: 'Subsidies', icon: '🎁' },
    { value: 'insurance', label: 'Insurance', icon: '🛡️' },
    { value: 'training', label: 'Training', icon: '📚' },
    { value: 'equipment', label: 'Equipment', icon: '🚜' },
    { value: 'irrigation', label: 'Irrigation', icon: '💧' },
  ];

  useEffect(() => {
    fetchSchemes();
  }, []);

  useEffect(() => {
    filterSchemes();
  }, [schemes, selectedCategory]);

  const fetchSchemes = async () => {
    try {
      setLoading(true);
      const response = await api.get('/schemes');
      setSchemes(response.data.data);
    } catch (error) {
      setToast({ type: 'error', message: error.message });
    } finally {
      setLoading(false);
    }
  };

  const filterSchemes = () => {
    if (selectedCategory === 'all') {
      setFilteredSchemes(schemes);
    } else {
      setFilteredSchemes(schemes.filter(s => s.category === selectedCategory));
    }
  };

  const handleCheckEligibility = (scheme) => {
    setSelectedScheme(scheme);
    setShowEligibilityModal(true);
    setEligibilityResult(null);
  };

  const submitEligibilityCheck = async (e) => {
    e.preventDefault();

    if (!eligibilityForm.landSize || !eligibilityForm.cropType || !eligibilityForm.annualIncome) {
      setToast({ type: 'error', message: 'Please fill all fields' });
      return;
    }

    try {
      setCheckingEligibility(true);
      const response = await api.post(`/schemes/${selectedScheme._id}/check-eligibility`, eligibilityForm);
      setEligibilityResult(response.data);
      
      if (response.data.isEligible) {
        setToast({ type: 'success', message: `Eligible! +${response.data.pointsEarned} points` });
      }
    } catch (error) {
      setToast({ type: 'error', message: error.message });
    } finally {
      setCheckingEligibility(false);
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      loan: '#fbbf24',
      subsidy: '#00ff88',
      insurance: '#3b82f6',
      training: '#a855f7',
      equipment: '#f59e0b',
      irrigation: '#00d4ff',
    };
    return colors[category] || '#ffffff';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-400">Loading schemes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">{t('schemes.title')}</h1>

      {/* Category Filter */}
      <div className="mb-8 overflow-x-auto">
        <div className="flex gap-3 pb-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat.value
                  ? 'bg-primary text-dark border-2 border-primary'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700 border-2 border-transparent'
              }`}
            >
              <span className="mr-2">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Schemes Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSchemes.map((scheme, index) => (
          <motion.div
            key={scheme._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="h-full flex flex-col">
              <div className="flex items-start justify-between mb-3">
                <div
                  className="px-3 py-1 rounded-full text-xs font-bold"
                  style={{ backgroundColor: `${getCategoryColor(scheme.category)}20`, color: getCategoryColor(scheme.category) }}
                >
                  {scheme.category.toUpperCase()}
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">{scheme.authority}</p>
                </div>
              </div>

              <h3 className="text-lg font-bold mb-2">
                {i18n.language === 'kn' ? scheme.nameKn : scheme.name}
              </h3>

              <p className="text-sm text-gray-400 mb-4 flex-grow">
                {i18n.language === 'kn' ? scheme.descriptionKn : scheme.description}
              </p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">{t('schemes.amount')}:</span>
                  <span className="font-bold text-primary">{scheme.amount}</span>
                </div>

                {scheme.eligibility.minLandSize > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">{t('schemes.minLand')}:</span>
                    <span className="font-bold">{scheme.eligibility.minLandSize} acres</span>
                  </div>
                )}

                {scheme.deadline && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">{t('schemes.deadline')}:</span>
                    <span className="font-bold text-warning">
                      {new Date(scheme.deadline).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-gray-700 space-y-2">
                <Button
                  onClick={() => handleCheckEligibility(scheme)}
                  className="w-full"
                  variant="outline"
                >
                  <CheckCircle className="mr-2" size={18} />
                  {t('schemes.checkEligibility')}
                </Button>

                <a
                  href={scheme.applicationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button className="w-full bg-secondary hover:bg-secondary/80">
                    <ExternalLink className="mr-2" size={18} />
                    {t('schemes.apply')}
                  </Button>
                </a>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredSchemes.length === 0 && (
        <div className="text-center py-12">
          <FileText className="mx-auto mb-4 text-gray-600" size={64} />
          <p className="text-gray-400 text-lg">No schemes found in this category</p>
        </div>
      )}

      {/* Eligibility Check Modal */}
      {showEligibilityModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-dark border border-primary rounded-lg p-6 max-w-md w-full max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-2xl font-bold mb-4">{t('schemes.eligibilityCheck')}</h3>
            <p className="text-gray-400 mb-4">
              {i18n.language === 'kn' ? selectedScheme.nameKn : selectedScheme.name}
            </p>

            {!eligibilityResult ? (
              <form onSubmit={submitEligibilityCheck} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t('schemes.landSize')} (acres) *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={eligibilityForm.landSize}
                    onChange={(e) => setEligibilityForm({ ...eligibilityForm, landSize: e.target.value })}
                    className="input-neon w-full"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t('schemes.cropType')} *
                  </label>
                  <input
                    type="text"
                    value={eligibilityForm.cropType}
                    onChange={(e) => setEligibilityForm({ ...eligibilityForm, cropType: e.target.value })}
                    className="input-neon w-full"
                    placeholder="e.g., Rice, Wheat"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t('schemes.annualIncome')} (₹) *
                  </label>
                  <input
                    type="number"
                    value={eligibilityForm.annualIncome}
                    onChange={(e) => setEligibilityForm({ ...eligibilityForm, annualIncome: e.target.value })}
                    className="input-neon w-full"
                    placeholder="0"
                    required
                  />
                </div>

                <div className="flex gap-3">
                  <Button type="submit" loading={checkingEligibility} className="flex-1">
                    {t('schemes.check')}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setShowEligibilityModal(false)}
                    className="flex-1 bg-gray-700 hover:bg-gray-600"
                  >
                    {t('common.cancel')}
                  </Button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div
                  className={`p-4 rounded-lg border-2 ${
                    eligibilityResult.isEligible
                      ? 'bg-primary/10 border-primary'
                      : 'bg-red-500/10 border-red-500'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    {eligibilityResult.isEligible ? (
                      <CheckCircle className="text-primary" size={32} />
                    ) : (
                      <XCircle className="text-red-500" size={32} />
                    )}
                    <p className="text-xl font-bold">
                      {eligibilityResult.isEligible ? t('schemes.eligible') : t('schemes.notEligible')}
                    </p>
                  </div>
                  <p className="text-sm">{eligibilityResult.message}</p>
                </div>

                {eligibilityResult.isEligible && eligibilityResult.scheme && (
                  <div className="space-y-3">
                    <div className="glass rounded-lg p-4">
                      <p className="text-sm text-gray-400 mb-1">{t('schemes.amount')}</p>
                      <p className="text-2xl font-bold text-primary">{eligibilityResult.scheme.amount}</p>
                    </div>

                    <div className="glass rounded-lg p-4">
                      <p className="text-sm text-gray-400 mb-2">{t('schemes.requiredDocs')}:</p>
                      <ul className="list-disc list-inside space-y-1">
                        {eligibilityResult.scheme.documents.map((doc, i) => (
                          <li key={i} className="text-sm">{doc}</li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={eligibilityResult.scheme.applicationLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="w-full">
                        <ExternalLink className="mr-2" size={18} />
                        {t('schemes.applyNow')}
                      </Button>
                    </a>
                  </div>
                )}

                {!eligibilityResult.isEligible && eligibilityResult.reasons && (
                  <div className="glass rounded-lg p-4">
                    <p className="text-sm text-gray-400 mb-2">{t('schemes.reasons')}:</p>
                    <ul className="space-y-1">
                      {eligibilityResult.reasons.map((reason, i) => (
                        <li key={i} className="text-sm text-red-400">• {reason}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <Button
                  onClick={() => {
                    setShowEligibilityModal(false);
                    setEligibilityResult(null);
                  }}
                  className="w-full bg-gray-700 hover:bg-gray-600"
                >
                  {t('common.close')}
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      )}

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default Schemes;