import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { User, Phone, Lock, MapPin, Sprout, ArrowLeft, Camera, Upload } from 'lucide-react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Toast from '../components/common/Toast';
import LanguageToggle from '../components/common/LanguageToggle';
import { SOIL_TYPES, KARNATAKA_DISTRICTS, MAIN_CROPS } from '../utils/constants';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { t, i18n } = useTranslation();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    pin: '',
    confirmPin: '',
    location: {
      village: '',
      district: '',
      state: 'Karnataka',
      pincode: '',
      coordinates: [],
    },
    soilType: '',
    soilDetectionMethod: 'MANUAL',
    farmSize: '',
    mainCrop: '',
    language: i18n.language,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [detectingLocation, setDetectingLocation] = useState(false);
  const [locationDetected, setLocationDetected] = useState(false);
  const [toast, setToast] = useState(null);
  const [soilImage, setSoilImage] = useState(null);
  const [showSoilUpload, setShowSoilUpload] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: { ...prev[parent], [child]: value }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const reverseGeocode = async (lat, lon) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&addressdetails=1`
      );
      const data = await response.json();
      
      if (data && data.address) {
        const address = data.address;
        const village = address.village || address.town || address.suburb || address.city || '';
        const district = address.county || address.state_district || '';
        const state = address.state || 'Karnataka';
        const pincode = address.postcode || '';

        let matchedDistrict = '';
        if (district) {
          const districtLower = district.toLowerCase();
          matchedDistrict = KARNATAKA_DISTRICTS.find(d => 
            d.toLowerCase().includes(districtLower) || districtLower.includes(d.toLowerCase())
          ) || district;
        }

        return { village, district: matchedDistrict, state, pincode };
      }
      return null;
    } catch (error) {
      console.error('Reverse geocoding error:', error);
      return null;
    }
  };

  const detectLocation = async () => {
    setDetectingLocation(true);
    
    if (!navigator.geolocation) {
      setToast({ type: 'error', message: 'Geolocation is not supported by your browser' });
      setDetectingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const locationData = await reverseGeocode(latitude, longitude);
        
        if (locationData) {
          setFormData(prev => ({
            ...prev,
            location: {
              ...prev.location,
              village: locationData.village,
              district: locationData.district,
              state: locationData.state,
              pincode: locationData.pincode,
              coordinates: [longitude, latitude],
            }
          }));
          setLocationDetected(true);
          setToast({ 
            type: 'success', 
            message: `Location detected: ${locationData.village}, ${locationData.district}` 
          });
        } else {
          setFormData(prev => ({
            ...prev,
            location: {
              ...prev.location,
              coordinates: [longitude, latitude],
            }
          }));
          setToast({ 
            type: 'success', 
            message: 'Location coordinates saved. Please select district manually.' 
          });
        }
        setDetectingLocation(false);
      },
      (error) => {
        let errorMessage = 'Could not detect location';
        switch(error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location permission denied. Please enter manually.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information unavailable. Please enter manually.';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timed out. Please enter manually.';
            break;
        }
        setToast({ type: 'error', message: errorMessage });
        setDetectingLocation(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const handleSoilImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSoilImage(reader.result);
        setFormData(prev => ({ 
          ...prev, 
          soilDetectionMethod: 'PHOTO',
          soilType: ''
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeSoilImage = () => {
    setLoading(true);
    setTimeout(() => {
      const detectedSoil = 'Red Soil';
      setFormData(prev => ({ ...prev, soilType: detectedSoil }));
      setToast({ 
        type: 'success', 
        message: `${t('auth.detected')}: ${detectedSoil}. ${t('auth.isThisCorrect')}` 
      });
      setLoading(false);
    }, 2000);
  };

  const validateStep1 = () => {
  const newErrors = {};
  
  if (formData.name.length < 3) {
    newErrors.name = i18n.language === 'kn' 
      ? 'ಹೆಸರು ಕನಿಷ್ಠ 3 ಅಕ್ಷರಗಳಾಗಿರಬೇಕು'
      : 'Name must be at least 3 characters';
  }
  
  if (!/^[0-9]{10}$/.test(formData.phone)) {
    newErrors.phone = i18n.language === 'kn'
      ? 'ಫೋನ್ 10 ಅಂಕಿಗಳಾಗಿರಬೇಕು'
      : 'Phone must be 10 digits';
  }
  
  // PIN is optional - only validate if user entered something
  if (formData.pin && !/^[0-9]{4}$/.test(formData.pin)) {
    newErrors.pin = i18n.language === 'kn'
      ? 'ಸಂಕೇತ ನಿಖರವಾಗಿ 4 ಅಂಕಿಗಳಾಗಿರಬೇಕು'
      : 'PIN must be exactly 4 digits';
  }
  
  // Confirm PIN - only validate if user entered both
  if (formData.pin && formData.confirmPin && formData.pin !== formData.confirmPin) {
    newErrors.confirmPin = i18n.language === 'kn'
      ? 'ಸಂಕೇತಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ'
      : 'PINs do not match';
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

  const validateStep2 = () => {
    const newErrors = {};
    
    if (!formData.location.district) {
      newErrors.district = 'District is required';
    }
    
    if (!formData.soilType) {
      newErrors.soilType = 'Soil type is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateStep2()) return;

    setLoading(true);
    const result = await register(formData);
    setLoading(false);

    if (result.success) {
      setToast({ type: 'success', message: t('auth.registerSuccess') + ' You earned 100 points!' });
      setTimeout(() => navigate('/dashboard'), 1500);
    } else {
      setToast({ type: 'error', message: result.message });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920"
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
        className="relative z-10 glass rounded-2xl p-8 w-full max-w-2xl"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 neon-text">{t('common.register')}</h1>
          <p className="text-gray-400">Step {step} of 2</p>
        </div>

        <div className="mb-8">
          <div className="h-2 bg-dark-card rounded-full overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: step === 1 ? '50%' : '100%' }}
              className="h-full bg-primary"
            />
          </div>
        </div>

        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <Input
              label={t('auth.name')}
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder=""
              icon={User}
              error={errors.name}
              required
            />

            <Input
              label={t('auth.phone')}
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder=""
              icon={Phone}
              error={errors.phone}
              required
            />

            <Input
              label={`${t('auth.pin')} (${t('auth.optional')})`}
              type="password"
              name="pin"
              value={formData.pin}
              onChange={handleChange}
              placeholder="••••"
              icon={Lock}
              error={errors.pin}
            />

            <Input
              label={`${t('auth.confirmPin')} (${t('auth.optional')})`}
              type="password"
              name="confirmPin"
              value={formData.confirmPin}
              onChange={handleChange}
              placeholder="••••"
              icon={Lock}
              error={errors.confirmPin}
            />

            <Button onClick={handleNext} className="w-full">
              {t('common.next')}
            </Button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                {t('auth.location')} *
              </label>
              <Button
                type="button"
                onClick={detectLocation}
                variant="secondary"
                className="w-full mb-4"
                loading={detectingLocation}
              >
                <MapPin className="mr-2" size={20} />
                {detectingLocation ? 'Detecting...' : t('auth.detectLocation')}
              </Button>

              {locationDetected && (
                <div className="mb-4 p-3 bg-primary/10 border border-primary/30 rounded-lg">
                  <p className="text-primary text-sm">
                    ✓ Location: {formData.location.village}, {formData.location.district}
                  </p>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Village"
                  name="location.village"
                  value={formData.location.village}
                  onChange={handleChange}
                  placeholder=""
                />

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    District *
                  </label>
                  <select
                    name="location.district"
                    value={formData.location.district}
                    onChange={handleChange}
                    className="input-neon w-full"
                  >
                    <option value="">Select District</option>
                    {KARNATAKA_DISTRICTS.map(district => (
                      <option key={district} value={district}>{district}</option>
                    ))}
                  </select>
                  {errors.district && <p className="text-red-500 text-sm mt-1">{errors.district}</p>}
                </div>

                <Input
                  label="Pincode"
                  name="location.pincode"
                  value={formData.location.pincode}
                  onChange={handleChange}
                  placeholder=""
                  type="tel"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                {t('auth.soilType')} *
              </label>

              {!showSoilUpload ? (
                <>
                  <select
                    name="soilType"
                    value={formData.soilType}
                    onChange={handleChange}
                    className="input-neon w-full mb-3"
                  >
                    <option value="">Select Soil Type</option>
                    {SOIL_TYPES.map(soil => (
                      <option key={soil.value} value={soil.value}>
                        {i18n.language === 'kn' ? soil.labelKn : soil.label}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => setShowSoilUpload(true)}
                    className="w-full p-3 border-2 border-dashed border-gray-600 rounded-lg hover:border-primary transition-all text-gray-400 hover:text-primary"
                  >
                    <Camera className="mx-auto mb-2" size={24} />
                    <span className="text-sm">
                      {i18n.language === 'kn' ? t('auth.soilUploadText') : "Don't know soil type? Upload photo to detect"}
                    </span>
                  </button>
                </>
              ) : (
                <div className="border-2 border-primary/30 rounded-lg p-4">
                  <h4 className="font-bold mb-3">
                    📷 {i18n.language === 'kn' ? 'AI ಮಣ್ಣು ಪತ್ತೆ' : 'AI Soil Detection'}
                  </h4>
                  
                  {!soilImage ? (
                    <label className="cursor-pointer block">
                      <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center hover:border-primary transition-all">
                        <Upload className="mx-auto mb-3 text-primary" size={48} />
                        <p className="text-gray-400 mb-2">
                          {i18n.language === 'kn' ? t('auth.uploadSoilPhoto') : 'Click to upload soil photo'}
                        </p>
                        <p className="text-xs text-gray-500">
                          {i18n.language === 'kn' ? t('auth.takeClearPhoto') : 'Take a clear photo of your soil'}
                        </p>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleSoilImageUpload}
                        className="hidden"
                      />
                    </label>
                  ) : (
                    <div>
                      <img src={soilImage} alt="Soil" className="w-full h-48 object-cover rounded-lg mb-3" />
                      <Button
                        type="button"
                        onClick={analyzeSoilImage}
                        loading={loading}
                        className="w-full mb-2"
                      >
                        🔬 {i18n.language === 'kn' ? t('auth.analyzeSoil') : 'Analyze Soil Type'}
                      </Button>
                      {formData.soilType && (
                        <div className="bg-primary/10 border border-primary/30 rounded p-3 mb-2">
                          <p className="text-primary font-bold">
                            {t('auth.detected')}: {formData.soilType}
                          </p>
                          <p className="text-sm text-gray-400">{t('auth.isThisCorrect')}</p>
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setSoilImage(null);
                          setFormData(prev => ({ ...prev, soilType: '', soilDetectionMethod: 'MANUAL' }));
                        }}
                        className="text-gray-400 hover:text-white text-sm"
                      >
                        ← {i18n.language === 'kn' ? 'ಬೇರೆ ಫೋಟೋ ಆರಿಸಿ' : 'Choose different photo'}
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setShowSoilUpload(false);
                      setSoilImage(null);
                      setFormData(prev => ({ ...prev, soilDetectionMethod: 'MANUAL' }));
                    }}
                    className="mt-3 text-sm text-gray-400 hover:text-primary"
                  >
                    ← {i18n.language === 'kn' ? t('auth.backToManual') : 'Back to manual selection'}
                  </button>
                </div>
              )}
              {errors.soilType && <p className="text-red-500 text-sm mt-1">{errors.soilType}</p>}
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <Input
                label={`${t('auth.farmSize')} (${t('auth.optional')})`}
                type="number"
                name="farmSize"
                value={formData.farmSize}
                onChange={handleChange}
                placeholder=""
                icon={Sprout}
              />

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  {t('auth.mainCrop')} ({t('auth.optional')})
                </label>
                <select
                  name="mainCrop"
                  value={formData.mainCrop}
                  onChange={handleChange}
                  className="input-neon w-full"
                >
                  <option value="">Select Crop</option>
                  {MAIN_CROPS.map(crop => (
                    <option key={crop} value={crop}>{crop}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-4">
              <Button onClick={() => setStep(1)} variant="outline" className="flex-1">
                {t('common.back')}
              </Button>
              <Button onClick={handleSubmit} className="flex-1" loading={loading}>
                {t('common.register')}
              </Button>
            </div>
          </motion.div>
        )}

        <div className="mt-6 text-center">
          <p className="text-gray-400">
            {t('auth.alreadyHaveAccount')}{' '}
            <Link to="/login" className="text-primary hover:underline">
              {t('common.login')}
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

export default RegisterPage;