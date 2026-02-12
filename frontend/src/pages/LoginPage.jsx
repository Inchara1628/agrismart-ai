import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Phone, Lock, ArrowLeft } from 'lucide-react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Toast from '../components/common/Toast';
import LanguageToggle from '../components/common/LanguageToggle';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    phone: '',
    pin: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    
    if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = t('auth.enterPhone');
    }
    
    if (!/^[0-9]{4}$/.test(formData.pin)) {
      newErrors.pin = t('auth.enterPin');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;

    setLoading(true);
    const result = await login(formData.phone, formData.pin);
    setLoading(false);

    if (result.success) {
      setToast({ type: 'success', message: t('auth.loginSuccess') });
      setTimeout(() => navigate('/dashboard'), 1000);
    } else {
      setToast({ type: 'error', message: result.message });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1920"
          alt="Background"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <div className="absolute top-6 right-6 z-20">
        <LanguageToggle />
      </div>

      <Link to="/" className="absolute top-6 left-6 z-20">
        <Button variant="outline" className="flex items-center gap-2">
          <ArrowLeft size={20} /> {t('common.back')}
        </Button>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 glass rounded-2xl p-8 w-full max-w-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 neon-text">AgriSmart AI</h1>
          <p className="text-gray-400">{t('common.welcome')}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label={t('auth.phone')}
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="9876543210"
            icon={Phone}
            error={errors.phone}
            required
          />

          <Input
            label={t('auth.pin')}
            type="password"
            name="pin"
            value={formData.pin}
            onChange={handleChange}
            placeholder="••••"
            icon={Lock}
            error={errors.pin}
            required
          />

          <Button type="submit" className="w-full" loading={loading}>
            {t('common.login')}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-400">
            {t('auth.dontHaveAccount')}{' '}
            <Link to="/register" className="text-primary hover:underline">
              {t('common.register')}
            </Link>
          </p>
        </div>
      </motion.div>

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

export default LoginPage;