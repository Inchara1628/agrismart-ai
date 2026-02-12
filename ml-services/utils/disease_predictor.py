import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  Upload,
  Scan,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Loader,
  Image as ImageIcon,
  RefreshCw,
  Info
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

export default function DiseaseDetectionPage() {
  const { t, i18n } = useTranslation();
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError('Please select a valid image file (PNG, JPG, JPEG)');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size should be less than 5MB');
        return;
      }

      setSelectedImage(file);
      setError(null);
      setResult(null);

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleScan = async () => {
    if (!selectedImage) {
      setError('Please select an image first');
      return;
    }

    try {
      setScanning(true);
      setError(null);
      setResult(null);

      // Create FormData
      const formData = new FormData();
      formData.append('image', selectedImage);

      console.log('Uploading image:', selectedImage.name);

      // FIXED: Correct API endpoint
      const response = await axios.post(
        'http://localhost:5001/api/ml/disease-detection',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          },
          timeout: 30000 // 30 second timeout for image processing
        }
      );

      console.log('Response:', response.data);

      if (response.data.success) {
        setResult(response.data.prediction);
      } else {
        setError('Failed to detect disease. Please try again.');
      }

      setScanning(false);
    } catch (err) {
      console.error('Error:', err);
      setScanning(false);

      if (err.code === 'ECONNABORTED') {
        setError('Request timeout. Image processing takes time. Please try again.');
      } else if (err.response) {
        setError(`Server error: ${err.response.data?.error || 'Unknown error'}`);
      } else if (err.request) {
        setError('Cannot connect to ML service. Please ensure it\'s running on port 5001.');
      } else {
        setError(`Error: ${err.message}`);
      }
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setResult(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'high':
        return 'text-red-400 bg-red-500/20 border-red-500/50';
      case 'medium':
        return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/50';
      case 'low':
        return 'text-green-400 bg-green-500/20 border-green-500/50';
      case 'none':
        return 'text-green-400 bg-green-500/20 border-green-500/50';
      default:
        return 'text-slate-400 bg-slate-500/20 border-slate-500/50';
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-3xl font-bold text-white mb-2">
            {i18n.language === 'en' ? '🔬 Disease Detection' : '🔬 ರೋಗ ಪತ್ತೆ'}
          </h1>
          <p className="text-slate-400">
            {i18n.language === 'en'
              ? 'Upload or capture a plant leaf image to detect diseases using AI'
              : 'AI ಬಳಸಿ ರೋಗಗಳನ್ನು ಪತ್ತೆಹಚ್ಚಲು ಸಸ್ಯದ ಎಲೆಯ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಸೆರೆಹಿಡಿಯಿರಿ'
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
            <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="font-semibold text-red-400 mb-1">Error</div>
              <div className="text-red-300 text-sm">{error}</div>
              <div className="text-red-300 text-xs mt-2">
                💡 Make sure ML service is running: <code className="bg-red-900/30 px-2 py-1 rounded">python app.py</code>
              </div>
            </div>
            <button onClick={() => setError(null)} className="text-red-400 hover:text-red-300">
              <XCircle className="w-5 h-5" />
            </button>
          </motion.div>
        )}

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Upload Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Image Preview */}
            <div className="bg-slate-800/50 border border-green-500/20 rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">
                {i18n.language === 'en' ? 'Plant Image' : 'ಸಸ್ಯದ ಚಿತ್ರ'}
              </h2>

              <div className="relative aspect-square bg-slate-900/50 border-2 border-dashed border-green-500/30 rounded-xl overflow-hidden">
                {imagePreview ? (
                  <>
                    <img
                      src={imagePreview}
                      alt="Selected plant"
                      className="w-full h-full object-cover"
                    />
                    {scanning && (
                      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
                        <div className="text-center">
                          <Loader className="w-12 h-12 text-green-400 animate-spin mx-auto mb-3" />
                          <div className="text-white font-semibold">
                            {i18n.language === 'en' ? 'Analyzing...' : 'ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...'}
                          </div>
                          <div className="text-slate-400 text-sm mt-1">
                            {i18n.language === 'en' ? 'This may take a few seconds' : 'ಇದು ಕೆಲವು ಸೆಕೆಂಡುಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಬಹುದು'}
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <ImageIcon className="w-16 h-16 text-slate-600 mx-auto mb-3" />
                      <p className="text-slate-400">
                        {i18n.language === 'en' ? 'No image selected' : 'ಯಾವುದೇ ಚಿತ್ರ ಆಯ್ಕೆಯಾಗಿಲ್ಲ'}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Upload Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
              />

              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-6 py-4 bg-slate-800/50 border border-green-500/30 text-green-400 rounded-xl font-semibold hover:bg-slate-700/50 hover:border-green-500/50 transition-all flex items-center justify-center space-x-2"
              >
                <Upload className="w-5 h-5" />
                <span>{i18n.language === 'en' ? 'Gallery' : 'ಗ್ಯಾಲರಿ'}</span>
              </button>

              <button
                onClick={() => {
                  // For demo, just open file picker with camera option
                  if (fileInputRef.current) {
                    fileInputRef.current.capture = 'environment';
                    fileInputRef.current.click();
                  }
                }}
                className="px-6 py-4 bg-slate-800/50 border border-green-500/30 text-green-400 rounded-xl font-semibold hover:bg-slate-700/50 hover:border-green-500/50 transition-all flex items-center justify-center space-x-2"
              >
                <Camera className="w-5 h-5" />
                <span>{i18n.language === 'en' ? 'Camera' : 'ಕ್ಯಾಮೆರಾ'}</span>
              </button>
            </div>

            {/* Scan Button */}
            <button
              onClick={handleScan}
              disabled={!selectedImage || scanning}
              className="w-full px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-green-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {scanning ? (
                <>
                  <Loader className="w-6 h-6 animate-spin" />
                  <span>{i18n.language === 'en' ? 'Scanning...' : 'ಸ್ಕ್ಯಾನ್ ಮಾಡಲಾಗುತ್ತಿದೆ...'}</span>
                </>
              ) : (
                <>
                  <Scan className="w-6 h-6" />
                  <span>{i18n.language === 'en' ? 'Scan Image' : 'ಚಿತ್ರ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ'}</span>
                </>
              )}
            </button>

            {/* Tips */}
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 flex items-start space-x-3">
              <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-blue-400 font-semibold mb-2">
                  {i18n.language === 'en' ? '📸 Tips for Best Results' : '📸 ಉತ್ತಮ ಫಲಿತಾಂಶಗಳಿಗಾಗಿ ಸಲಹೆಗಳು'}
                </div>
                <ul className="text-sm text-blue-300 space-y-1">
                  <li>• {i18n.language === 'en' ? 'Take clear, well-lit photos' : 'ಸ್ಪಷ್ಟ, ಉತ್ತಮ ಬೆಳಕಿನ ಫೋಟೋಗಳನ್ನು ತೆಗೆಯಿರಿ'}</li>
                  <li>• {i18n.language === 'en' ? 'Focus on infected leaf areas' : 'ಸೋಂಕಿತ ಎಲೆ ಪ್ರದೇಶಗಳ ಮೇಲೆ ಕೇಂದ್ರೀಕರಿಸಿ'}</li>
                  <li>• {i18n.language === 'en' ? 'Avoid blurry images' : 'ಅಸ್ಪಷ್ಟ ಚಿತ್ರಗಳನ್ನು ತಪ್ಪಿಸಿ'}</li>
                  <li>• {i18n.language === 'en' ? 'Use natural daylight when possible' : 'ಸಾಧ್ಯವಾದಾಗ ನೈಸರ್ಗಿಕ ಹಗಲು ಬೆಳಕನ್ನು ಬಳಸಿ'}</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Results Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {result ? (
              <>
                {/* Disease Info Card */}
                <div className="bg-slate-800/50 border border-green-500/20 rounded-xl p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h2 className="text-xl font-bold text-white">
                      {i18n.language === 'en' ? 'Detection Results' : 'ಪತ್ತೆ ಫಲಿತಾಂಶಗಳು'}
                    </h2>
                    <button
                      onClick={handleReset}
                      className="px-3 py-1 bg-slate-700 border border-slate-600 text-slate-300 rounded-lg text-sm hover:bg-slate-600 transition-all flex items-center space-x-1"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>{i18n.language === 'en' ? 'Reset' : 'ಮರುಹೊಂದಿಸಿ'}</span>
                    </button>
                  </div>

                  {/* Disease Name */}
                  <div className="mb-6">
                    <div className="flex items-center space-x-3 mb-3">
                      {result.severity === 'None' ? (
                        <CheckCircle className="w-8 h-8 text-green-400" />
                      ) : (
                        <AlertTriangle className="w-8 h-8 text-red-400" />
                      )}
                      <div>
                        <div className="text-2xl font-bold text-white">{result.disease}</div>
                        <div className="flex items-center space-x-2 mt-1">
                          <div className="text-sm text-slate-400">
                            Confidence: <span className="text-green-400 font-semibold">{result.confidence}%</span>
                          </div>
                          <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${getSeverityColor(result.severity)}`}>
                            {result.severity} Severity
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Treatment */}
                  <div className="space-y-4">
                    <div className="bg-slate-900/50 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-8 h-8 bg-red-500/20 rounded-lg flex items-center justify-center">
                          <span className="text-lg">💊</span>
                        </div>
                        <div className="font-semibold text-white">
                          {i18n.language === 'en' ? 'Treatment' : 'ಚಿಕಿತ್ಸೆ'}
                        </div>
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed">{result.treatment}</p>
                    </div>

                    <div className="bg-slate-900/50 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                          <span className="text-lg">🛡️</span>
                        </div>
                        <div className="font-semibold text-white">
                          {i18n.language === 'en' ? 'Prevention' : 'ತಡೆಗಟ್ಟುವಿಕೆ'}
                        </div>
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed">{result.prevention}</p>
                    </div>

                    <div className="bg-slate-900/50 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
                          <span className="text-lg">🌱</span>
                        </div>
                        <div className="font-semibold text-white">
                          {i18n.language === 'en' ? 'Organic Solution' : 'ಸಾವಯವ ಪರಿಹಾರ'}
                        </div>
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed">{result.organic_solution}</p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-4">
                  <button className="px-4 py-3 bg-blue-500/10 border border-blue-500/30 text-blue-400 rounded-xl font-semibold hover:bg-blue-500/20 transition-all">
                    {i18n.language === 'en' ? '📥 Save Report' : '📥 ವರದಿ ಉಳಿಸಿ'}
                  </button>
                  <button className="px-4 py-3 bg-green-500/10 border border-green-500/30 text-green-400 rounded-xl font-semibold hover:bg-green-500/20 transition-all">
                    {i18n.language === 'en' ? '🔗 Share' : '🔗 ಹಂಚಿಕೊಳ್ಳಿ'}
                  </button>
                </div>
              </>
            ) : (
              <div className="bg-slate-800/50 border border-green-500/20 rounded-xl p-12 text-center">
                <Scan className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400 text-lg mb-2">
                  {i18n.language === 'en' ? 'No scan results yet' : 'ಇನ್ನೂ ಸ್ಕ್ಯಾನ್ ಫಲಿತಾಂಶಗಳಿಲ್ಲ'}
                </p>
                <p className="text-slate-500 text-sm">
                  {i18n.language === 'en'
                    ? 'Upload a plant image and click "Scan Image" to detect diseases'
                    : 'ಸಸ್ಯ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ರೋಗಗಳನ್ನು ಪತ್ತೆಹಚ್ಚಲು "ಚಿತ್ರ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ" ಕ್ಲಿಕ್ ಮಾಡಿ'
                  }
                </p>
              </div>
            )}

            {/* Scan History (Placeholder) */}
            <div className="bg-slate-800/50 border border-green-500/20 rounded-xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">
                {i18n.language === 'en' ? '📜 Recent Scans' : '📜 ಇತ್ತೀಚಿನ ಸ್ಕ್ಯಾನ್‌ಗಳು'}
              </h3>
              <p className="text-slate-400 text-sm">
                {i18n.language === 'en' ? 'Your scan history will appear here' : 'ನಿಮ್ಮ ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ'}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}