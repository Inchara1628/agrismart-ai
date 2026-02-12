import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Flame,
  AlertTriangle,
  XCircle,
  CheckCircle,
  Heart,
  Wind,
  Droplets,
  DollarSign,
  Leaf,
  Target,
  TrendingUp,
  Users,
  Shield,
  Award
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function StubbleBurningPage() {
  const { t, i18n } = useTranslation();
  const [pledged, setPledged] = useState(false);

  const impacts = [
    {
      icon: Wind,
      title: 'Air Pollution',
      titleKn: 'ವಾಯು ಮಾಲಿನ್ಯ',
      value: '287 AQI',
      description: 'Severe air quality causing respiratory problems',
      descriptionKn: 'ಉಸಿರಾಟದ ಸಮಸ್ಯೆಗಳನ್ನು ಉಂಟುಮಾಡುವ ತೀವ್ರ ವಾಯು ಗುಣಮಟ್ಟ',
      color: 'from-red-500 to-orange-600',
      stat: '40% increase in respiratory cases'
    },
    {
      icon: Heart,
      title: 'Health Crisis',
      titleKn: 'ಆರೋಗ್ಯ ಬಿಕ್ಕಟ್ಟು',
      value: '40% ↑',
      description: 'Respiratory issues, eye irritation, heart problems',
      descriptionKn: 'ಉಸಿರಾಟದ ಸಮಸ್ಯೆಗಳು, ಕಣ್ಣಿನ ಕಿರಿಕಿರಿ, ಹೃದಯ ಸಮಸ್ಯೆಗಳು',
      color: 'from-pink-500 to-rose-600',
      stat: 'Children & elderly most affected'
    },
    {
      icon: Droplets,
      title: 'Soil Degradation',
      titleKn: 'ಮಣ್ಣಿನ ಅವನತಿ',
      value: '25% Loss',
      description: 'Loss of essential nutrients and beneficial microbes',
      descriptionKn: 'ಅಗತ್ಯ ಪೋಷಕಾಂಶಗಳು ಮತ್ತು ಪ್ರಯೋಜನಕಾರಿ ಸೂಕ್ಷ್ಮಾಣುಗಳ ನಷ್ಟ',
      color: 'from-yellow-500 to-orange-600',
      stat: 'Reduces soil fertility permanently'
    },
    {
      icon: DollarSign,
      title: 'Economic Loss',
      titleKn: 'ಆರ್ಥಿಕ ನಷ್ಟ',
      value: '₹42,000 Cr',
      description: 'Annual economic loss to nation',
      descriptionKn: 'ರಾಷ್ಟ್ರಕ್ಕೆ ವಾರ್ಷಿಕ ಆರ್ಥಿಕ ನಷ್ಟ',
      color: 'from-purple-500 to-pink-600',
      stat: 'Lost crop residue value + health costs'
    }
  ];

  const alternatives = [
    {
      icon: CheckCircle,
      title: 'Zero-Till Farming',
      titleKn: 'ಶೂನ್ಯ-ಉಳುವು ಕೃಷಿ',
      description: 'Plant next crop directly without burning residue',
      descriptionKn: 'ಕಾಡ್ ಸುಡದೆ ನೇರವಾಗಿ ಮುಂದಿನ ಬೆಳೆ ನೆಡಿ',
      benefit: 'Save ₹2,000-3,000/acre',
      benefitKn: '₹2,000-3,000/ಎಕರೆ ಉಳಿಸಿ',
      steps: [
        'Use Happy Seeder or Zero-Till Drill',
        'Seeds planted through residue',
        'Residue acts as mulch'
      ],
      stepsKn: [
        'ಹ್ಯಾಪಿ ಸೀಡರ್ ಅಥವಾ ಝೀರೋ-ಟಿಲ್ ಡ್ರಿಲ್ ಬಳಸಿ',
        'ಕಾಡ್ ಮೂಲಕ ಬೀಜಗಳನ್ನು ನೆಡಲಾಗುತ್ತದೆ',
        'ಕಾಡ್ ಮಲ್ಚ್ ಆಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ'
      ],
      color: 'from-green-500 to-emerald-600',
      subsidy: 'Govt subsidy available on machines'
    },
    {
      icon: Leaf,
      title: 'Composting',
      titleKn: 'ಗೊಬ್ಬರ ತಯಾರಿಕೆ',
      description: 'Convert crop residue into valuable organic manure',
      descriptionKn: 'ಬೆಳೆ ಕಾಡ್ ಅನ್ನು ಮೌಲ್ಯಯುತ ಸಾವಯವ ಗೊಬ್ಬರವಾಗಿ ಪರಿವರ್ತಿಸಿ',
      benefit: 'Earn ₹5,000-8,000/acre',
      benefitKn: '₹5,000-8,000/ಎಕರೆ ಗಳಿಸಿ',
      steps: [
        'Collect and pile residue',
        'Add decomposer culture',
        'Ready in 40-60 days'
      ],
      stepsKn: [
        'ಕಾಡ್ ಸಂಗ್ರಹಿಸಿ ರಾಶಿ ಮಾಡಿ',
        'ಕೊಳೆಯಿಸುವ ಸಂಸ್ಕೃತಿ ಸೇರಿಸಿ',
        '40-60 ದಿನಗಳಲ್ಲಿ ಸಿದ್ಧ'
      ],
      color: 'from-emerald-500 to-green-600',
      subsidy: 'Free decomposer from Govt'
    },
    {
      icon: Droplets,
      title: 'Mulching',
      titleKn: 'ಮಲ್ಚಿಂಗ್',
      description: 'Spread residue as soil cover to retain moisture',
      descriptionKn: 'ತೇವಾಂಶ ಉಳಿಸಿಕೊಳ್ಳಲು ಮಣ್ಣಿನ ಹೊದಿಕೆಯಾಗಿ ಕಾಡ್ ಹರಡಿ',
      benefit: 'Retain 30-40% more moisture',
      benefitKn: '30-40% ಹೆಚ್ಚು ತೇವಾಂಶ ಉಳಿಸಿ',
      steps: [
        'Chop residue finely',
        'Spread evenly on field',
        'Reduces water need'
      ],
      stepsKn: [
        'ಕಾಡ್ ಅನ್ನು ಸೂಕ್ಷ್ಮವಾಗಿ ಕತ್ತರಿಸಿ',
        'ಹೊಲದಲ್ಲಿ ಸಮವಾಗಿ ಹರಡಿ',
        'ನೀರಿನ ಅಗತ್ಯ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ'
      ],
      color: 'from-blue-500 to-cyan-600',
      subsidy: 'Mulcher machines on rent available'
    },
    {
      icon: DollarSign,
      title: 'Bio-Energy',
      titleKn: 'ಜೈವಿಕ ಇಂಧನ',
      description: 'Sell residue to biomass power plants',
      descriptionKn: 'ಬಯೋಮಾಸ್ ವಿದ್ಯುತ್ ಘಟಕಗಳಿಗೆ ಕಾಡ್ ಮಾರಿ',
      benefit: 'Earn ₹1,500-2,000/ton',
      benefitKn: '₹1,500-2,000/ಟನ್ ಗಳಿಸಿ',
      steps: [
        'Bale the residue',
        'Contact biomass plant',
        'They will pickup from field'
      ],
      stepsKn: [
        'ಕಾಡ್ ಅನ್ನು ಬಾಳೆ ಮಾಡಿ',
        'ಬಯೋಮಾಸ್ ಘಟಕವನ್ನು ಸಂಪರ್ಕಿಸಿ',
        'ಅವರು ಹೊಲದಿಂದ ತೆಗೆದುಕೊಳ್ಳುತ್ತಾರೆ'
      ],
      color: 'from-orange-500 to-red-600',
      subsidy: 'Baling machine subsidy available'
    },
    {
      icon: TrendingUp,
      title: 'Incorporation',
      titleKn: 'ಮಣ್ಣಿನಲ್ಲಿ ಬೆರೆಸುವುದು',
      description: 'Mix residue back into soil using rotavator',
      descriptionKn: 'ರೊಟವೇಟರ್ ಬಳಸಿ ಕಾಡ್ ಅನ್ನು ಮಣ್ಣಿನಲ್ಲಿ ಬೆರೆಸಿ',
      benefit: 'Improves soil organic matter',
      benefitKn: 'ಮಣ್ಣಿನ ಸಾವಯವ ವಸ್ತು ಸುಧಾರಿಸುತ್ತದೆ',
      steps: [
        'Use rotavator/disc harrow',
        'Mix residue with soil',
        'Add decomposer if needed'
      ],
      stepsKn: [
        'ರೊಟವೇಟರ್/ಡಿಸ್ಕ್ ಹ್ಯಾರೋ ಬಳಸಿ',
        'ಕಾಡ್ ಅನ್ನು ಮಣ್ಣಿನೊಂದಿಗೆ ಬೆರೆಸಿ',
        'ಅಗತ್ಯವಿದ್ದರೆ ಕೊಳೆಯಿಸುವ ಸಂಸ್ಕೃತಿ ಸೇರಿಸಿ'
      ],
      color: 'from-purple-500 to-pink-600',
      subsidy: 'Machine hire subsidy'
    },
    {
      icon: Shield,
      title: 'Biochar Production',
      titleKn: 'ಬಯೋಚಾರ್ ಉತ್ಪಾದನೆ',
      description: 'Convert to charcoal for soil amendment',
      descriptionKn: 'ಮಣ್ಣು ಸುಧಾರಣೆಗಾಗಿ ಇದ್ದಿಲಾಗಿ ಪರಿವರ್ತಿಸಿ',
      benefit: 'High-value product',
      benefitKn: 'ಹೆಚ್ಚಿನ ಮೌಲ್ಯದ ಉತ್ಪನ್ನ',
      steps: [
        'Use biochar kiln',
        'Controlled burning without oxygen',
        'Mix with soil or sell'
      ],
      stepsKn: [
        'ಬಯೋಚಾರ್ ಕಿಲ್ನ್ ಬಳಸಿ',
        'ಆಮ್ಲಜನಕವಿಲ್ಲದೆ ನಿಯಂತ್ರಿತ ದಹನ',
        'ಮಣ್ಣಿನೊಂದಿಗೆ ಬೆರೆಸಿ ಅಥವಾ ಮಾರಾಟ ಮಾಡಿ'
      ],
      color: 'from-slate-500 to-gray-600',
      subsidy: 'Training & equipment support'
    }
  ];

  const successStories = [
    {
      name: 'Ramesh Kumar',
      nameKn: 'ರಮೇಶ್ ಕುಮಾರ್',
      location: 'Punjab',
      locationKn: 'ಪಂಜಾಬ್',
      story: 'Switched to zero-till farming. Saved ₹15,000 and increased yield by 12%',
      storyKn: 'ಝೀರೋ-ಟಿಲ್ ಕೃಷಿಗೆ ಬದಲಾಯಿಸಿದರು. ₹15,000 ಉಳಿಸಿದರು ಮತ್ತು ಇಳುವರಿ 12% ಹೆಚ್ಚಿಸಿದರು',
      image: 'https://ui-avatars.com/api/?name=Ramesh+Kumar&background=10b981&color=fff&size=64'
    },
    {
      name: 'Lakshmi Devi',
      nameKn: 'ಲಕ್ಷ್ಮೀ ದೇವಿ',
      location: 'Haryana',
      locationKn: 'ಹರಿಯಾಣ',
      story: 'Started composting. Now earns ₹30,000 extra per season from organic manure',
      storyKn: 'ಗೊಬ್ಬರ ತಯಾರಿಕೆ ಪ್ರಾರಂಭಿಸಿದರು. ಈಗ ಸಾವಯವ ಗೊಬ್ಬರದಿಂದ ಪ್ರತಿ ಕಾಲಕ್ಕೆ ₹30,000 ಹೆಚ್ಚುವರಿ ಗಳಿಸುತ್ತಾರೆ',
      image: 'https://ui-avatars.com/api/?name=Lakshmi+Devi&background=ec4899&color=fff&size=64'
    },
    {
      name: 'Suresh Patil',
      nameKn: 'ಸುರೇಶ್ ಪಾಟೀಲ್',
      location: 'Karnataka',
      locationKn: 'ಕರ್ನಾಟಕ',
      story: 'Sells residue to bio-power plant. Earning ₹25,000 per season',
      storyKn: 'ಬಯೋ-ಪವರ್ ಘಟಕಕ್ಕೆ ಕಾಡ್ ಮಾರಾಟ ಮಾಡುತ್ತಾರೆ. ಪ್ರತಿ ಕಾಲಕ್ಕೆ ₹25,000 ಗಳಿಸುತ್ತಾರೆ',
      image: 'https://ui-avatars.com/api/?name=Suresh+Patil&background=3b82f6&color=fff&size=64'
    }
  ];

  const handlePledge = () => {
    setPledged(true);
    // Save pledge to backend
    fetch('http://localhost:5173/api/pledges', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: localStorage.getItem('userId'),
        pledgeType: 'no-stubble-burning',
        date: new Date().toISOString()
      })
    }).catch(console.error);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-red-900/40 to-orange-900/40 backdrop-blur-lg border-2 border-red-500/50 rounded-2xl p-8 mb-8 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center">
                <Flame className="w-8 h-8 text-red-400 animate-pulse" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">
                  {i18n.language === 'en' ? '🚨 Stop Stubble Burning!' : '🚨 ಕಾಡ್ ಸುಡುವುದನ್ನು ನಿಲ್ಲಿಸಿ!'}
                </h1>
                <p className="text-slate-300">
                  {i18n.language === 'en'
                    ? 'A national crisis. Let\'s adopt sustainable alternatives together!'
                    : 'ರಾಷ್ಟ್ರೀಯ ಬಿಕ್ಕಟ್ಟು. ಸುಸ್ಥಿರ ಪರ್ಯಾಯಗಳನ್ನು ಒಟ್ಟಾಗಿ ಅಳವಡಿಸೋಣ!'
                  }
                </p>
              </div>
            </div>

            {!pledged ? (
              <button
                onClick={handlePledge}
                className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-green-500/50 transition-all flex items-center space-x-2"
              >
                <CheckCircle className="w-6 h-6" />
                <span>
                  {i18n.language === 'en' ? 'Take Pledge - I Will Not Burn' : 'ಪ್ರತಿಜ್ಞೆ ತೆಗೆದುಕೊಳ್ಳಿ - ನಾನು ಸುಡುವುದಿಲ್ಲ'}
                </span>
              </button>
            ) : (
              <div className="flex items-center space-x-3 bg-green-500/20 border border-green-500/50 rounded-xl p-4">
                <Award className="w-8 h-8 text-green-400" />
                <div>
                  <div className="font-semibold text-white">
                    {i18n.language === 'en' ? '✅ Pledge Taken!' : '✅ ಪ್ರತಿಜ್ಞೆ ತೆಗೆದುಕೊಂಡಿದ್ದೀರಿ!'}
                  </div>
                  <div className="text-sm text-green-300">
                    {i18n.language === 'en'
                      ? 'Thank you for being a responsible farmer!'
                      : 'ಜವಾಬ್ದಾರಿಯುತ ರೈತರಾಗಿರುವುದಕ್ಕೆ ಧನ್ಯವಾದಗಳು!'
                    }
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Impacts Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-6">
            {i18n.language === 'en' ? '💔 Harmful Impacts' : '💔 ಹಾನಿಕಾರಕ ಪರಿಣಾಮಗಳು'}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {impacts.map((impact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-800/50 border border-red-500/30 rounded-xl p-6 hover:border-red-500/50 transition-all"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${impact.color} rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
                  <impact.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {i18n.language === 'en' ? impact.title : impact.titleKn}
                </h3>
                <div className="text-3xl font-bold text-red-400 mb-3">{impact.value}</div>
                <p className="text-sm text-slate-300 mb-3">
                  {i18n.language === 'en' ? impact.description : impact.descriptionKn}
                </p>
                <div className="text-xs text-slate-400 border-t border-slate-700 pt-3">
                  {impact.stat}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Alternatives Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-6">
            {i18n.language === 'en' ? '💚 Sustainable Alternatives (Earn More!)' : '💚 ಸುಸ್ಥಿರ ಪರ್ಯಾಯಗಳು (ಹೆಚ್ಚು ಗಳಿಸಿ!)'}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {alternatives.map((alt, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-800/50 border border-green-500/30 rounded-xl p-6 hover:border-green-500/50 transition-all"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${alt.color} rounded-xl flex items-center justify-center mb-4`}>
                  <alt.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {i18n.language === 'en' ? alt.title : alt.titleKn}
                </h3>
                <p className="text-sm text-slate-300 mb-3">
                  {i18n.language === 'en' ? alt.description : alt.descriptionKn}
                </p>
                <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-3 mb-4">
                  <div className="text-green-400 font-semibold">
                    💰 {i18n.language === 'en' ? alt.benefit : alt.benefitKn}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-slate-300">
                    {i18n.language === 'en' ? 'How to do:' : 'ಹೇಗೆ ಮಾಡುವುದು:'}
                  </div>
                  {(i18n.language === 'en' ? alt.steps : alt.stepsKn).map((step, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-sm text-slate-400">
                      <span className="text-green-400">✓</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-slate-700 text-xs text-blue-400">
                  🎁 {alt.subsidy}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Success Stories */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-6">
            {i18n.language === 'en' ? '🌟 Success Stories' : '🌟 ಯಶಸ್ಸಿನ ಕಥೆಗಳು'}
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {successStories.map((story, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-800/50 border border-green-500/20 rounded-xl p-6 hover:border-green-500/40 transition-all"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-16 h-16 rounded-full border-2 border-green-500/50"
                  />
                  <div>
                    <div className="font-semibold text-white">
                      {i18n.language === 'en' ? story.name : story.nameKn}
                    </div>
                    <div className="text-sm text-slate-400">
                      {i18n.language === 'en' ? story.location : story.locationKn}
                    </div>
                  </div>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  "{i18n.language === 'en' ? story.story : story.storyKn}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}