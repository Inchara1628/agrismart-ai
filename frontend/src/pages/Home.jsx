import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Sprout, 
  Brain, 
  Cloud, 
  Users, 
  Award,
  TrendingUp,
  ChevronRight,
  Leaf,
  CheckCircle,
  ArrowRight,
  Globe,
  Shield,
  Zap,
  Heart,
  MessageCircle,
  UserPlus
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

const communities = [
  {
    id: 'rice',
    name: 'Rice Farmers',
    nameKn: 'ಅಕ್ಕಿ ರೈತರು',
    icon: '🌾',
    members: 2847,
    posts: 1243,
    color: 'from-green-500 to-emerald-600',
    description: 'Join rice farmers community for tips, market prices, and disease management'
  },
  {
    id: 'wheat',
    name: 'Wheat Growers',
    nameKn: 'ಗೋಧಿ ಬೆಳೆಗಾರರು',
    icon: '🌾',
    members: 1923,
    posts: 892,
    color: 'from-yellow-500 to-orange-600',
    description: 'Connect with wheat farmers, share experiences and get expert advice'
  },
  {
    id: 'cotton',
    name: 'Cotton Cultivators',
    nameKn: 'ಹತ್ತಿ ಬೆಳೆಗಾರರು',
    icon: '🌸',
    members: 1564,
    posts: 743,
    color: 'from-pink-500 to-rose-600',
    description: 'Cotton farming community for pest control and best practices'
  },
  {
    id: 'sugarcane',
    name: 'Sugarcane Farmers',
    nameKn: 'ಕಬ್ಬು ರೈತರು',
    icon: '🎋',
    members: 1289,
    posts: 634,
    color: 'from-green-600 to-teal-600',
    description: 'Join sugarcane growers for irrigation tips and market updates'
  },
  {
    id: 'vegetables',
    name: 'Vegetable Growers',
    nameKn: 'ತರಕಾರಿ ಬೆಳೆಗಾರರು',
    icon: '🥬',
    members: 3421,
    posts: 2156,
    color: 'from-lime-500 to-green-600',
    description: 'Share tips on vegetable farming and organic practices'
  },
  {
    id: 'fruits',
    name: 'Fruit Orchards',
    nameKn: 'ಹಣ್ಣಿನ ತೋಟಗಾರರು',
    icon: '🍎',
    members: 1876,
    posts: 1023,
    color: 'from-red-500 to-pink-600',
    description: 'Fruit cultivation community for orchard management'
  },
  {
    id: 'organic',
    name: 'Organic Farming',
    nameKn: 'ಸಾವಯವ ಕೃಷಿ',
    icon: '🌱',
    members: 2341,
    posts: 1456,
    color: 'from-green-500 to-lime-600',
    description: 'Learn and share organic farming techniques'
  },
  {
    id: 'dairy',
    name: 'Dairy Farmers',
    nameKn: 'ಡೈರಿ ರೈತರು',
    icon: '🐄',
    members: 1654,
    posts: 876,
    color: 'from-blue-500 to-cyan-600',
    description: 'Dairy farming and animal husbandry community'
  }
];

const features = [
  {
    icon: Brain,
    title: 'AI Crop Prediction',
    titleKn: 'AI ಬೆಳೆ ಮುನ್ಸೂಚನೆ',
    description: 'Get AI-powered crop recommendations based on soil and climate',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Leaf,
    title: 'Disease Detection',
    titleKn: 'ರೋಗ ಪತ್ತೆ',
    description: 'Identify plant diseases instantly with image recognition',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: Cloud,
    title: 'Weather Forecast',
    titleKn: 'ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ',
    description: 'Real-time weather updates and 7-day agricultural forecast',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: TrendingUp,
    title: 'Market Prices',
    titleKn: 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು',
    description: 'Live crop prices and market trends across India',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: Users,
    title: 'Community Forum',
    titleKn: 'ಸಮುದಾಯ ವೇದಿಕೆ',
    description: 'Connect with farmers, share experiences and get advice',
    color: 'from-indigo-500 to-purple-500'
  },
  {
    icon: Award,
    title: 'Gamification',
    titleKn: 'ಪ್ರೋತ್ಸಾಹ ವ್ಯವಸ್ಥೆ',
    description: 'Earn points, badges and compete on leaderboards',
    color: 'from-pink-500 to-rose-500'
  }
];

export default function Home() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [joiningCommunity, setJoiningCommunity] = useState(null);

  const handleJoinCommunity = (communityId) => {
    setJoiningCommunity(communityId);
    
    // Save to localStorage
    const joinedCommunities = JSON.parse(localStorage.getItem('joinedCommunities') || '[]');
    if (!joinedCommunities.includes(communityId)) {
      joinedCommunities.push(communityId);
      localStorage.setItem('joinedCommunities', JSON.stringify(joinedCommunities));
    }
    
    setTimeout(() => {
      navigate('/register');
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-lg border-b border-green-500/20 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div 
              className="flex items-center space-x-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-green-500/50">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text">
                AgriSmart AI
              </span>
            </motion.div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => i18n.changeLanguage(i18n.language === 'en' ? 'kn' : 'en')}
                className="px-4 py-2 rounded-lg bg-slate-800/50 border border-green-500/30 text-green-400 hover:bg-slate-700/50 transition-all"
              >
                <Globe className="w-4 h-4 inline mr-2" />
                {i18n.language === 'en' ? 'ಕನ್ನಡ' : 'English'}
              </button>
              <button
                onClick={() => navigate('/login')}
                className="px-6 py-2 rounded-lg border border-green-500/50 text-green-400 hover:bg-green-500/10 transition-all"
              >
                {t('login')}
              </button>
              <button
                onClick={() => navigate('/register')}
                className="px-6 py-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold hover:shadow-lg hover:shadow-green-500/50 transition-all"
              >
                {t('register')}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-green-500/5 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full mb-6">
                <span className="text-green-400 text-sm font-semibold">
                  {i18n.language === 'en' ? '🚀 AI-Powered Sustainable Farming' : '🚀 AI ಚಾಲಿತ ಸುಸ್ಥಿರ ಕೃಷಿ'}
                </span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                {i18n.language === 'en' ? (
                  <>
                    Transform Your Farm with{' '}
                    <span className="bg-gradient-to-r from-green-400 via-emerald-500 to-cyan-400 text-transparent bg-clip-text">
                      AI Technology
                    </span>
                  </>
                ) : (
                  <>
                    AI ತಂತ್ರಜ್ಞಾನದೊಂದಿಗೆ{' '}
                    <span className="bg-gradient-to-r from-green-400 via-emerald-500 to-cyan-400 text-transparent bg-clip-text">
                      ನಿಮ್ಮ ಹೊಲವನ್ನು ಪರಿವರ್ತಿಸಿ
                    </span>
                  </>
                )}
              </h1>

              <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                {i18n.language === 'en' 
                  ? 'Join thousands of farmers using AI for better yields, sustainable practices, and increased profits.'
                  : 'ಉತ್ತಮ ಇಳುವರಿ, ಸುಸ್ಥಿರ ಅಭ್ಯಾಸಗಳು ಮತ್ತು ಹೆಚ್ಚಿದ ಲಾಭಕ್ಕಾಗಿ AI ಬಳಸುವ ಸಾವಿರಾರು ರೈತರನ್ನು ಸೇರಿ.'
                }
              </p>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => navigate('/register')}
                  className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-green-500/50 transition-all transform hover:scale-105 flex items-center space-x-2"
                >
                  <span>{i18n.language === 'en' ? 'Get Started Free' : 'ಉಚಿತವಾಗಿ ಪ್ರಾರಂಭಿಸಿ'}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                
                <button
                  onClick={() => document.getElementById('communities').scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-4 bg-slate-800/50 border border-green-500/30 text-green-400 rounded-xl font-semibold text-lg hover:bg-slate-700/50 transition-all flex items-center space-x-2"
                >
                  <Users className="w-5 h-5" />
                  <span>{i18n.language === 'en' ? 'Join Communities' : 'ಸಮುದಾಯಗಳನ್ನು ಸೇರಿ'}</span>
                </button>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">50K+</div>
                  <div className="text-sm text-slate-400">{i18n.language === 'en' ? 'Farmers' : 'ರೈತರು'}</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">95%</div>
                  <div className="text-sm text-slate-400">{i18n.language === 'en' ? 'Accuracy' : 'ನಿಖರತೆ'}</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">24/7</div>
                  <div className="text-sm text-slate-400">{i18n.language === 'en' ? 'Support' : 'ಬೆಂಬಲ'}</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-green-500/20 border border-green-500/20">
                <img
                  src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800"
                  alt="Smart Farming"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
              </div>
              
              {/* Floating Stats Cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-10 -left-4 bg-slate-900/90 backdrop-blur-lg border border-green-500/30 rounded-xl p-4 shadow-xl"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-semibold">AI Predictions</div>
                    <div className="text-green-400 text-sm">98% Accurate</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute bottom-10 -right-4 bg-slate-900/90 backdrop-blur-lg border border-cyan-500/30 rounded-xl p-4 shadow-xl"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-semibold">Profit Increase</div>
                    <div className="text-cyan-400 text-sm">+45% Average</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Communities Section */}
      <section id="communities" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              {i18n.language === 'en' ? 'Join Farming Communities' : 'ಕೃಷಿ ಸಮುದಾಯಗಳನ್ನು ಸೇರಿ'}
            </h2>
            <p className="text-xl text-slate-400">
              {i18n.language === 'en' 
                ? 'Connect with farmers growing the same crops. Share knowledge, get advice, and grow together.'
                : 'ಅದೇ ಬೆಳೆಗಳನ್ನು ಬೆಳೆಯುವ ರೈತರೊಂದಿಗೆ ಸಂಪರ್ಕ ಸಾಧಿಸಿ. ಜ್ಞಾನವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ, ಸಲಹೆ ಪಡೆಯಿರಿ ಮತ್ತು ಒಟ್ಟಿಗೆ ಬೆಳೆಯಿರಿ.'
              }
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {communities.map((community, index) => (
              <motion.div
                key={community.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-800/50 backdrop-blur-lg border border-green-500/20 rounded-xl p-6 hover:border-green-500/50 transition-all group"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${community.color} rounded-xl flex items-center justify-center text-3xl mb-4 shadow-lg group-hover:shadow-2xl transition-all`}>
                  {community.icon}
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2">
                  {i18n.language === 'en' ? community.name : community.nameKn}
                </h3>
                
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                  {community.description}
                </p>

                <div className="flex items-center justify-between text-sm text-slate-400 mb-4">
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{community.members.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MessageCircle className="w-4 h-4" />
                    <span>{community.posts.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleJoinCommunity(community.id)}
                  disabled={joiningCommunity === community.id}
                  className={`w-full py-2.5 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all ${
                    joiningCommunity === community.id
                      ? 'bg-green-500/50 text-white cursor-not-allowed'
                      : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:shadow-lg hover:shadow-green-500/50'
                  }`}
                >
                  {joiningCommunity === community.id ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      <span>{i18n.language === 'en' ? 'Joined!' : 'ಸೇರಿದ್ದೀರಿ!'}</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4" />
                      <span>{i18n.language === 'en' ? 'Join Community' : 'ಸೇರಿ'}</span>
                    </>
                  )}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              {i18n.language === 'en' ? 'Powerful Features' : 'ಶಕ್ತಿಶಾಲಿ ವೈಶಿಷ್ಟ್ಯಗಳು'}
            </h2>
            <p className="text-xl text-slate-400">
              {i18n.language === 'en' 
                ? 'Everything you need to make farming smarter and more profitable'
                : 'ಕೃಷಿಯನ್ನು ಬುದ್ಧಿವಂತ ಮತ್ತು ಹೆಚ್ಚು ಲಾಭದಾಯಕವಾಗಿಸಲು ನಿಮಗೆ ಬೇಕಾದುದೆಲ್ಲವೂ'
              }
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-800/50 backdrop-blur-lg border border-green-500/20 rounded-xl p-6 hover:border-green-500/50 hover:shadow-xl hover:shadow-green-500/10 transition-all group"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:shadow-2xl transition-all`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {i18n.language === 'en' ? feature.title : feature.titleKn}
                </h3>
                <p className="text-slate-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-green-900/20 to-emerald-900/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              {i18n.language === 'en' ? 'Ready to Transform Your Farm?' : 'ನಿಮ್ಮ ಹೊಲವನ್ನು ಪರಿವರ್ತಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?'}
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              {i18n.language === 'en' 
                ? 'Join thousands of farmers already using AgriSmart AI'
                : 'ಈಗಾಗಲೇ AgriSmart AI ಬಳಸುತ್ತಿರುವ ಸಾವಿರಾರು ರೈತರನ್ನು ಸೇರಿ'
              }
            </p>
            <button
              onClick={() => navigate('/register')}
              className="px-12 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-green-500/50 transition-all transform hover:scale-105"
            >
              {i18n.language === 'en' ? 'Start Free Today' : 'ಇಂದೇ ಉಚಿತವಾಗಿ ಪ್ರಾರಂಭಿಸಿ'}
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-green-500/20">
        <div className="max-w-7xl mx-auto text-center text-slate-400">
          <p>© 2024 AgriSmart AI. {i18n.language === 'en' ? 'All rights reserved.' : 'ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.'}</p>
        </div>
      </footer>
    </div>
  );
}