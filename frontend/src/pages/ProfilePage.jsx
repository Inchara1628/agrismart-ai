// ============================================
// ProfilePage.jsx
// ============================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Edit2,
  Save,
  X,
  Camera,
  Leaf,
  Award,
  TrendingUp
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';

const ProfilePage = () => {
  const { t, i18n } = useTranslation();
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    village: user?.village || '',
    district: user?.district || '',
    state: user?.state || 'Karnataka',
    farmSize: user?.farmSize || '',
    soilType: user?.soilType || '',
    mainCrop: user?.mainCrop || ''
  });

  const stats = {
    cropsGrown: 5,
    totalYield: '125 tons',
    avgProfit: '₹2.5L/season',
    activeDays: 45
  };

  const handleSave = async () => {
    try {
      await updateUser(formData);
      setIsEditing(false);
    } catch (error) {
      console.error('Update failed:', error);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-6"
        >
          <h1 className="text-3xl font-bold text-white">
            {i18n.language === 'en' ? 'Profile' : 'ಪ್ರೊಫೈಲ್'}
          </h1>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center space-x-2"
            >
              <Edit2 className="w-4 h-4" />
              <span>{i18n.language === 'en' ? 'Edit Profile' : 'ಪ್ರೊಫೈಲ್ ಬದಲಿಸಿ'}</span>
            </button>
          ) : (
            <div className="flex space-x-2">
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>{i18n.language === 'en' ? 'Save' : 'ಉಳಿಸಿ'}</span>
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 bg-slate-800 border border-red-500/50 text-red-400 rounded-lg font-semibold hover:bg-slate-700 transition-all flex items-center space-x-2"
              >
                <X className="w-4 h-4" />
                <span>{i18n.language === 'en' ? 'Cancel' : 'ರದ್ದು'}</span>
              </button>
            </div>
          )}
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-green-500/20 rounded-xl p-8 mb-6"
        >
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <div className="relative">
              <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-5xl text-white shadow-2xl shadow-green-500/50">
                {formData.name.charAt(0).toUpperCase()}
              </div>
              {isEditing && (
                <button className="absolute bottom-0 right-0 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors">
                  <Camera className="w-5 h-5" />
                </button>
              )}
            </div>

            <div className="flex-1 text-center sm:text-left">
              {!isEditing ? (
                <>
                  <h2 className="text-3xl font-bold text-white mb-2">{formData.name}</h2>
                  <p className="text-slate-400 mb-1">{formData.email}</p>
                  <p className="text-slate-400">{formData.phone}</p>
                  <div className="flex items-center justify-center sm:justify-start space-x-2 mt-2 text-slate-400">
                    <MapPin className="w-4 h-4" />
                    <span>{formData.village}, {formData.district}, {formData.state}</span>
                  </div>
                </>
              ) : (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-700 border border-green-500/30 rounded-lg text-white focus:outline-none focus:border-green-500/50"
                    placeholder="Full Name"
                  />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-700 border border-green-500/30 rounded-lg text-white focus:outline-none focus:border-green-500/50"
                    placeholder="Email"
                  />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-700 border border-green-500/30 rounded-lg text-white focus:outline-none focus:border-green-500/50"
                    placeholder="Phone"
                  />
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { icon: Leaf, label: 'Crops Grown', labelKn: 'ಬೆಳೆಗಳು ಬೆಳೆದವು', value: stats.cropsGrown, color: 'from-green-500 to-emerald-600' },
            { icon: TrendingUp, label: 'Total Yield', labelKn: 'ಒಟ್ಟು ಇಳುವರಿ', value: stats.totalYield, color: 'from-blue-500 to-cyan-600' },
            { icon: Award, label: 'Avg Profit', labelKn: 'ಸರಾಸರಿ ಲಾಭ', value: stats.avgProfit, color: 'from-yellow-500 to-orange-600' },
            { icon: User, label: 'Active Days', labelKn: 'ಸಕ್ರಿಯ ದಿನಗಳು', value: stats.activeDays, color: 'from-purple-500 to-pink-600' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-800/50 border border-green-500/20 rounded-xl p-6"
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center mb-3`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-slate-400">
                {i18n.language === 'en' ? stat.label : stat.labelKn}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Farm Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-800/50 border border-green-500/20 rounded-xl p-6"
        >
          <h3 className="text-xl font-bold text-white mb-4">
            {i18n.language === 'en' ? 'Farm Details' : 'ಹೊಲದ ವಿವರಗಳು'}
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-slate-400 mb-2">
                {i18n.language === 'en' ? 'Village' : 'ಗ್ರಾಮ'}
              </label>
              <input
                type="text"
                value={formData.village}
                onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                disabled={!isEditing}
                className="w-full px-4 py-2 bg-slate-700 border border-green-500/30 rounded-lg text-white focus:outline-none focus:border-green-500/50 disabled:opacity-50"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2">
                {i18n.language === 'en' ? 'District' : 'ಜಿಲ್ಲೆ'}
              </label>
              <input
                type="text"
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                disabled={!isEditing}
                className="w-full px-4 py-2 bg-slate-700 border border-green-500/30 rounded-lg text-white focus:outline-none focus:border-green-500/50 disabled:opacity-50"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2">
                {i18n.language === 'en' ? 'Farm Size (acres)' : 'ಹೊಲದ ಗಾತ್ರ (ಎಕರೆ)'}
              </label>
              <input
                type="number"
                value={formData.farmSize}
                onChange={(e) => setFormData({ ...formData, farmSize: e.target.value })}
                disabled={!isEditing}
                className="w-full px-4 py-2 bg-slate-700 border border-green-500/30 rounded-lg text-white focus:outline-none focus:border-green-500/50 disabled:opacity-50"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2">
                {i18n.language === 'en' ? 'Soil Type' : 'ಮಣ್ಣಿನ ಪ್ರಕಾರ'}
              </label>
              <select
                value={formData.soilType}
                onChange={(e) => setFormData({ ...formData, soilType: e.target.value })}
                disabled={!isEditing}
                className="w-full px-4 py-2 bg-slate-700 border border-green-500/30 rounded-lg text-white focus:outline-none focus:border-green-500/50 disabled:opacity-50"
              >
                <option value="">Select</option>
                <option value="red_soil">Red Soil</option>
                <option value="black_soil">Black Soil</option>
                <option value="alluvial_soil">Alluvial Soil</option>
                <option value="laterite_soil">Laterite Soil</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm text-slate-400 mb-2">
                {i18n.language === 'en' ? 'Main Crop' : 'ಮುಖ್ಯ ಬೆಳೆ'}
              </label>
              <input
                type="text"
                value={formData.mainCrop}
                onChange={(e) => setFormData({ ...formData, mainCrop: e.target.value })}
                disabled={!isEditing}
                className="w-full px-4 py-2 bg-slate-700 border border-green-500/30 rounded-lg text-white focus:outline-none focus:border-green-500/50 disabled:opacity-50"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfilePage;
