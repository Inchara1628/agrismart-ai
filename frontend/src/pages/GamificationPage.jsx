import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Trophy,
  Star,
  Zap,
  Target,
  TrendingUp,
  Users,
  Crown,
  Medal,
  Flame,
  Sparkles,
  CheckCircle,
  Lock
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';

export default function GamificationPage() {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const userStats = {
    level: 7,
    points: 1250,
    nextLevelPoints: 1500,
    rank: 23,
    totalUsers: 2847,
    badgesEarned: 12,
    totalBadges: 25,
    streak: 15
  };

  const badges = [
    {
      id: 1,
      name: 'Early Adopter',
      nameKn: 'ಮೊದಲ ಬಳಕೆದಾರ',
      description: 'Joined AgriSmart AI in first month',
      descriptionKn: 'ಮೊದಲ ತಿಂಗಳಲ್ಲಿ AgriSmart AI ಸೇರಿದ್ದೀರಿ',
      icon: '🌟',
      earned: true,
      earnedDate: '2024-11-01',
      rarity: 'legendary',
      color: 'from-yellow-500 to-orange-600',
      points: 100
    },
    {
      id: 2,
      name: 'Crop Master',
      nameKn: 'ಬೆಳೆ ಮಾಸ್ಟರ್',
      description: 'Got 10 crop recommendations',
      descriptionKn: '10 ಬೆಳೆ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆದಿದ್ದೀರಿ',
      icon: '🌾',
      earned: true,
      earnedDate: '2024-11-15',
      rarity: 'rare',
      color: 'from-green-500 to-emerald-600',
      points: 50
    },
    {
      id: 3,
      name: 'Disease Detective',
      nameKn: 'ರೋಗ ಪತ್ತೆಗಾರ',
      description: 'Scanned 5 plants for diseases',
      descriptionKn: '5 ಸಸ್ಯಗಳಿಗೆ ರೋಗ ಪತ್ತೆ ಮಾಡಿದ್ದೀರಿ',
      icon: '🔬',
      earned: true,
      earnedDate: '2024-11-18',
      rarity: 'rare',
      color: 'from-red-500 to-pink-600',
      points: 50
    },
    {
      id: 4,
      name: 'Streak Master',
      nameKn: 'ಸ್ಟ್ರೀಕ್ ಮಾಸ್ಟರ್',
      description: '15-day login streak',
      descriptionKn: '15 ದಿನಗಳ ಲಾಗಿನ್ ಸ್ಟ್ರೀಕ್',
      icon: '🔥',
      earned: true,
      earnedDate: '2024-12-01',
      rarity: 'epic',
      color: 'from-orange-500 to-red-600',
      points: 75
    },
    {
      id: 5,
      name: 'Community Champion',
      nameKn: 'ಸಮುದಾಯ ಚಾಂಪಿಯನ್',
      description: 'Posted 10 times in community',
      descriptionKn: 'ಸಮುದಾಯದಲ್ಲಿ 10 ಬಾರಿ ಪೋಸ್ಟ್ ಮಾಡಿದ್ದೀರಿ',
      icon: '💬',
      earned: true,
      earnedDate: '2024-11-22',
      rarity: 'rare',
      color: 'from-blue-500 to-cyan-600',
      points: 50
    },
    {
      id: 6,
      name: 'Harvest Hero',
      nameKn: 'ಸುಗ್ಗಿ ಹೀರೋ',
      description: 'Record 3 successful harvests',
      descriptionKn: '3 ಯಶಸ್ವಿ ಸುಗ್ಗಿಗಳನ್ನು ದಾಖಲಿಸಿದ್ದೀರಿ',
      icon: '🎯',
      earned: false,
      rarity: 'epic',
      color: 'from-purple-500 to-pink-600',
      points: 75
    },
    {
      id: 7,
      name: 'Profit Pro',
      nameKn: 'ಲಾಭ ವೃತ್ತಿಪರ',
      description: 'Increase profit by 50%',
      descriptionKn: 'ಲಾಭವನ್ನು 50% ಹೆಚ್ಚಿಸಿದ್ದೀರಿ',
      icon: '💰',
      earned: false,
      rarity: 'legendary',
      color: 'from-yellow-500 to-orange-600',
      points: 100
    },
    {
      id: 8,
      name: 'AI Pioneer',
      nameKn: 'AI ಪ್ರವರ್ತಕ',
      description: 'Used all AI features',
      descriptionKn: 'ಎಲ್ಲಾ AI ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ಬಳಸಿದ್ದೀರಿ',
      icon: '🤖',
      earned: true,
      earnedDate: '2024-12-01',
      rarity: 'epic',
      color: 'from-purple-500 to-indigo-600',
      points: 75
    }
  ];

  const leaderboard = [
    {
      rank: 1,
      name: 'Ramesh Kumar',
      avatar: 'https://ui-avatars.com/api/?name=Ramesh+Kumar&background=fbbf24&color=fff',
      points: 3420,
      level: 12,
      badges: 20,
      location: 'Karnataka'
    },
    {
      rank: 2,
      name: 'Lakshmi Devi',
      avatar: 'https://ui-avatars.com/api/?name=Lakshmi+Devi&background=c0c0c0&color=000',
      points: 2980,
      level: 11,
      badges: 18,
      location: 'Tamil Nadu'
    },
    {
      rank: 3,
      name: 'Suresh Patil',
      avatar: 'https://ui-avatars.com/api/?name=Suresh+Patil&background=cd7f32&color=fff',
      points: 2650,
      level: 10,
      badges: 17,
      location: 'Maharashtra'
    },
    ...Array.from({ length: 20 }, (_, i) => ({
      rank: i + 4,
      name: `Farmer ${i + 4}`,
      avatar: `https://ui-avatars.com/api/?name=Farmer+${i + 4}&background=10b981&color=fff`,
      points: 2500 - (i * 100),
      level: 9 - Math.floor(i / 3),
      badges: 15 - i,
      location: 'India'
    }))
  ];

  const dailyChallenges = [
    {
      id: 1,
      title: 'Weather Check',
      titleKn: 'ಹವಾಮಾನ ಪರಿಶೀಲನೆ',
      description: 'Check weather forecast',
      descriptionKn: 'ಹವಾಮಾನ ಮುನ್ಸೂಚನೆಯನ್ನು ಪರಿಶೀಲಿಸಿ',
      points: 10,
      completed: true,
      icon: '☁️'
    },
    {
      id: 2,
      title: 'Community Post',
      titleKn: 'ಸಮುದಾಯ ಪೋಸ್ಟ್',
      description: 'Share something with community',
      descriptionKn: 'ಸಮುದಾಯದೊಂದಿಗೆ ಏನನ್ನಾದರೂ ಹಂಚಿಕೊಳ್ಳಿ',
      points: 20,
      completed: false,
      icon: '💬'
    },
    {
      id: 3,
      title: 'Market Prices',
      titleKn: 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು',
      description: 'Check today\'s crop prices',
      descriptionKn: 'ಇಂದಿನ ಬೆಳೆ ಬೆಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
      points: 10,
      completed: false,
      icon: '📈'
    }
  ];

  const progressPercentage = (userStats.points / userStats.nextLevelPoints) * 100;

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
            {i18n.language === 'en' ? '🏆 Gamification' : '🏆 ಆಟ ವ್ಯವಸ್ಥೆ'}
          </h1>
          <p className="text-slate-400">
            {i18n.language === 'en'
              ? 'Earn points, unlock badges, and compete with other farmers'
              : 'ಅಂಕಗಳನ್ನು ಗಳಿಸಿ, ಬ್ಯಾಡ್ಜ್‌ಗಳನ್ನು ಅನ್‌ಲಾಕ್ ಮಾಡಿ ಮತ್ತು ಇತರ ರೈತರೊಂದಿಗೆ ಸ್ಪರ್ಧಿಸಿ'
            }
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex space-x-2 mb-6 overflow-x-auto pb-2">
          {['overview', 'badges', 'leaderboard'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg font-semibold whitespace-nowrap transition-all ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                  : 'bg-slate-800/50 text-slate-400 hover:text-white'
              }`}
            >
              {tab === 'overview' && (i18n.language === 'en' ? 'Overview' : 'ಸಾರಾಂಶ')}
              {tab === 'badges' && (i18n.language === 'en' ? 'Badges' : 'ಬ್ಯಾಡ್ಜ್‌ಗಳು')}
              {tab === 'leaderboard' && (i18n.language === 'en' ? 'Leaderboard' : 'ಲೀಡರ್‌ಬೋರ್ಡ್')}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/30 rounded-xl p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-purple-400" />
                  </div>
                  <div className="text-3xl font-bold text-white">#{userStats.rank}</div>
                </div>
                <div className="text-sm text-slate-400">
                  {i18n.language === 'en' ? 'Your Rank' : 'ನಿಮ್ಮ ಶ್ರೇಣಿ'}
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {i18n.language === 'en' ? 'out of' : 'ಒಟ್ಟು'} {userStats.totalUsers.toLocaleString()}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 border border-green-500/30 rounded-xl p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                    <Star className="w-6 h-6 text-green-400" />
                  </div>
                  <div className="text-3xl font-bold text-white">{userStats.points}</div>
                </div>
                <div className="text-sm text-slate-400">
                  {i18n.language === 'en' ? 'Total Points' : 'ಒಟ್ಟು ಅಂಕಗಳು'}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border border-blue-500/30 rounded-xl p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="text-3xl font-bold text-white">{userStats.badgesEarned}/{userStats.totalBadges}</div>
                </div>
                <div className="text-sm text-slate-400">
                  {i18n.language === 'en' ? 'Badges Earned' : 'ಬ್ಯಾಡ್ಜ್‌ಗಳು ಗಳಿಸಿದ'}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-orange-900/30 to-red-900/30 border border-orange-500/30 rounded-xl p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                    <Flame className="w-6 h-6 text-orange-400" />
                  </div>
                  <div className="text-3xl font-bold text-white">{userStats.streak}</div>
                </div>
                <div className="text-sm text-slate-400">
                  {i18n.language === 'en' ? 'Day Streak' : 'ದಿನಗಳ ಸ್ಟ್ರೀಕ್'}
                </div>
              </motion.div>
            </div>

            {/* Level Progress */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-green-500/30 rounded-xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">
                    {i18n.language === 'en' ? 'Level' : 'ಹಂತ'} {userStats.level}
                  </h3>
                  <p className="text-slate-400">
                    {userStats.points}/{userStats.nextLevelPoints} {i18n.language === 'en' ? 'points to next level' : 'ಮುಂದಿನ ಹಂತಕ್ಕೆ ಅಂಕಗಳು'}
                  </p>
                </div>
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/50">
                  <Zap className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="relative h-4 bg-slate-700/50 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
                />
              </div>
            </motion.div>

            {/* Daily Challenges */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">
                {i18n.language === 'en' ? '🎯 Daily Challenges' : '🎯 ದೈನಂದಿನ ಸವಾಲುಗಳು'}
              </h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {dailyChallenges.map((challenge, index) => (
                  <motion.div
                    key={challenge.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`bg-slate-800/50 border rounded-xl p-6 ${
                      challenge.completed ? 'border-green-500/50' : 'border-slate-700/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-3xl">{challenge.icon}</div>
                      {challenge.completed ? (
                        <CheckCircle className="w-6 h-6 text-green-400" />
                      ) : (
                        <div className="text-yellow-400 font-semibold">+{challenge.points}</div>
                      )}
                    </div>
                    <h3 className="font-semibold text-white mb-1">
                      {i18n.language === 'en' ? challenge.title : challenge.titleKn}
                    </h3>
                    <p className="text-sm text-slate-400">
                      {i18n.language === 'en' ? challenge.description : challenge.descriptionKn}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Badges Tab */}
        {activeTab === 'badges' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {badges.map((badge, index) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`bg-slate-800/50 border rounded-xl p-6 ${
                  badge.earned ? 'border-green-500/50' : 'border-slate-700/50 opacity-50'
                }`}
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${badge.color} rounded-full flex items-center justify-center text-4xl mx-auto mb-4 shadow-lg ${
                  badge.earned ? 'shadow-2xl' : ''
                }`}>
                  {badge.earned ? badge.icon : <Lock className="w-8 h-8 text-white" />}
                </div>
                <h3 className="text-lg font-bold text-white text-center mb-2">
                  {i18n.language === 'en' ? badge.name : badge.nameKn}
                </h3>
                <p className="text-sm text-slate-400 text-center mb-3">
                  {i18n.language === 'en' ? badge.description : badge.descriptionKn}
                </p>
                <div className="flex items-center justify-center space-x-3 text-sm">
                  <span className={`px-3 py-1 rounded-full font-semibold ${
                    badge.rarity === 'legendary' ? 'bg-yellow-500/20 text-yellow-400' :
                    badge.rarity === 'epic' ? 'bg-purple-500/20 text-purple-400' :
                    badge.rarity === 'rare' ? 'bg-blue-500/20 text-blue-400' :
                    'bg-slate-500/20 text-slate-400'
                  }`}>
                    {badge.rarity.toUpperCase()}
                  </span>
                  <span className="text-green-400 font-semibold">+{badge.points}</span>
                </div>
                {badge.earned && badge.earnedDate && (
                  <div className="mt-3 pt-3 border-t border-slate-700 text-xs text-slate-500 text-center">
                    Earned: {new Date(badge.earnedDate).toLocaleDateString()}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {/* Leaderboard Tab */}
        {activeTab === 'leaderboard' && (
          <div className="bg-slate-800/50 border border-green-500/20 rounded-xl overflow-hidden">
            {leaderboard.map((farmer, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.02 }}
                className={`flex items-center space-x-4 p-4 border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors ${
                  index === 0 ? 'bg-gradient-to-r from-yellow-900/20 to-transparent' :
                  index === 1 ? 'bg-gradient-to-r from-gray-800/20 to-transparent' :
                  index === 2 ? 'bg-gradient-to-r from-orange-900/20 to-transparent' : ''
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                  index === 0 ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white' :
                  index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-black' :
                  index === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-600 text-white' :
                  'bg-slate-700 text-slate-400'
                }`}>
                  {index < 3 ? <Crown className="w-6 h-6" /> : `#${farmer.rank}`}
                </div>
                
                <img
                  src={farmer.avatar}
                  alt={farmer.name}
                  className="w-12 h-12 rounded-full border-2 border-green-500/50"
                />
                
                <div className="flex-1">
                  <div className="font-semibold text-white">{farmer.name}</div>
                  <div className="text-sm text-slate-400">{farmer.location}</div>
                </div>
                
                <div className="text-right">
                  <div className="font-bold text-green-400">{farmer.points.toLocaleString()}</div>
                  <div className="text-xs text-slate-400">Level {farmer.level}</div>
                </div>
                
                <div className="text-center">
                  <div className="text-yellow-400 font-semibold">{farmer.badges}</div>
                  <div className="text-xs text-slate-400">
                    {i18n.language === 'en' ? 'badges' : 'ಬ್ಯಾಡ್ಜ್‌ಗಳು'}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}