import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Star, Trophy, Award, TrendingUp, Sprout, Bug, Cloud, DollarSign } from 'lucide-react';
import StatsCard from '../components/dashboard/StatsCard';
import QuickAction from '../components/dashboard/QuickAction';
import { getGreeting, getGreetingKn } from '../utils/helpers';

const DashboardPage = () => {
  const { user } = useAuth();
  const { t, i18n } = useTranslation();

  const greeting = i18n.language === 'kn' ? getGreetingKn() : getGreeting();

  const quickActions = [
    {
      icon: Sprout,
      label: t('navigation.cropRecommendation'),
      description: 'Get AI-powered crop recommendations',
      path: '/crops',
      color: 'primary',
    },
    {
      icon: Bug,
      label: t('navigation.diseaseDetection'),
      description: 'Detect plant diseases instantly',
      path: '/disease',
      color: 'secondary',
    },
    {
      icon: Cloud,
      label: t('navigation.weather'),
      description: 'Check weather forecast',
      path: '/weather',
      color: 'accent',
    },
    {
      icon: DollarSign,
      label: t('navigation.marketPrices'),
      description: 'View current market prices',
      path: '/market',
      color: 'warning',
    },
  ];

  const recentActivities = [
    { action: 'Logged in', time: 'Just now', icon: '🚀' },
    { action: 'Checked weather', time: '2 hours ago', icon: '☁️' },
    { action: 'Disease detected', time: 'Yesterday', icon: '🔬' },
    { action: 'Posted in community', time: '2 days ago', icon: '💬' },
    { action: 'Earned badge', time: '3 days ago', icon: '🏆' },
  ];

  return (
    <div className="p-6 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-xl p-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          {greeting}, <span className="neon-text">{user?.name}!</span>
        </h1>
        <p className="text-gray-400">
          {new Date().toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <StatsCard
            icon={Star}
            label={t('gamification.totalPoints')}
            value={user?.totalPoints || 0}
            color="primary"
            link="/gamification"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <StatsCard
            icon={Trophy}
            label={t('gamification.currentLevel')}
            value={user?.level || 1}
            color="secondary"
            link="/gamification"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <StatsCard
            icon={Award}
            label={t('gamification.earnedBadges')}
            value={user?.badges?.length || 0}
            color="accent"
            link="/gamification"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <StatsCard
            icon={TrendingUp}
            label={t('gamification.streak')}
            value={user?.streak || 0}
            color="warning"
          />
        </motion.div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-6">{t('dashboard.quickActions')}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <QuickAction {...action} />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass rounded-xl p-6"
        >
          <h3 className="text-xl font-bold mb-4">{t('dashboard.recentActivity')}</h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 hover:bg-primary/5 rounded-lg transition-all"
              >
                <span className="text-2xl">{activity.icon}</span>
                <div className="flex-1">
                  <p className="font-medium">{activity.action}</p>
                  <p className="text-sm text-gray-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-4 text-primary hover:underline">
            {t('dashboard.viewAll')} →
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass rounded-xl p-6"
        >
          <h3 className="text-xl font-bold mb-4">
            Latest from {t('navigation.community')}
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-dark-card rounded-lg">
              <p className="font-medium mb-2">Best practices for organic farming</p>
              <p className="text-sm text-gray-400">by Manjunath • 2 hours ago</p>
            </div>
            <div className="p-4 bg-dark-card rounded-lg">
              <p className="font-medium mb-2">
                Tomato disease identification help needed
              </p>
              <p className="text-sm text-gray-400">by Lakshmi • 5 hours ago</p>
            </div>
            <div className="p-4 bg-dark-card rounded-lg">
              <p className="font-medium mb-2">Success story: 50% yield increase!</p>
              <p className="text-sm text-gray-400">by Raghu • Yesterday</p>
            </div>
          </div>
          <button className="mt-4 text-primary hover:underline">
            Visit Forum →
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardPage;
