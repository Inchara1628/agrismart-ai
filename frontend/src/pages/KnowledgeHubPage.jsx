import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Video,
  FileText,
  Search,
  Play,
  Clock,
  Eye,
  Star,
  Leaf,
  Droplets,
  Bug,
  Sprout,
  CloudRain
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function KnowledgeHubPage() {
  const { t, i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: 'All', nameKn: 'ಎಲ್ಲಾ', icon: BookOpen, color: 'text-green-400' },
    { id: 'crop-management', name: 'Crop Management', nameKn: 'ಬೆಳೆ ನಿರ್ವಹಣೆ', icon: Leaf, color: 'text-green-400' },
    { id: 'irrigation', name: 'Irrigation', nameKn: 'ನೀರಾವರಿ', icon: Droplets, color: 'text-blue-400' },
    { id: 'pest-control', name: 'Pest Control', nameKn: 'ಕೀಟ ನಿಯಂತ್ರಣ', icon: Bug, color: 'text-red-400' },
    { id: 'soil-health', name: 'Soil Health', nameKn: 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ', icon: Sprout, color: 'text-yellow-400' },
    { id: 'weather', name: 'Weather Tips', nameKn: 'ಹವಾಮಾನ ಸಲಹೆಗಳು', icon: CloudRain, color: 'text-cyan-400' }
  ];

  const videos = [
  {
    id: 1,
    title: 'Modern ಪದ್ಧತಿಯಲ್ಲಿ ಭತ್ತ ಇಷ್ಟು ಸುಲಭ',
    titleKn: 'ಆಧುನಿಕ ಅಕ್ಕಿ ಬೆಳೆ ತಂತ್ರಗಳು',
    url: 'https://www.youtube.com/watch?v=-EJwp3qvuZU',
    thumbnail: 'https://i.ytimg.com/vi/-EJwp3qvuZU/hqdefault.jpg',
    duration: '14:00',
    views: 149000,
    category: 'crop-management',
    description: 'ಭತ್ತದ/ಅಕ್ಕಿ ಬೆಳೆ ಮಾಡಲು ಆಧುನಿಕ ತಂತ್ರಗಳು – ಕನ್ನಡದಲ್ಲಿ',
    descriptionKn: 'ಕನ್ನಡದಲ್ಲಿ ಭತ್ತದ/ಅಕ್ಕಿ ಬೆಳೆ ಮಾಡಲು ಆಧುನಿಕ ತಂತ್ರಗಳು',
    language: 'Kannada',
    rating: 4.9
  },
  {
    id: 2,
    title: 'Drip Irrigation System In Kannada',
    titleKn: 'ಡ್ರಿಪ್ ನೀರಾವರಿ ಸ್ಥಾಪನಾ ಮಾರ್ಗದರ್ಶಿ',
    url: 'https://www.youtube.com/watch?v=tFsmiXSwDuc',
    thumbnail: 'https://i.ytimg.com/vi/tFsmiXSwDuc/hqdefault.jpg',
    duration: '13:40',
    views: 131000,
    category: 'irrigation',
    description: 'ಹನಿ ನೀರಾವರಿ ಪದ್ಧತಿ – ಸಂಪೂರ್ಣ ವಿವರಣೆ ಕನ್ನಡದಲ್ಲಿ',
    descriptionKn: 'ಹನಿ ನೀರಾವರಿ ಪದ್ಧತಿ – ಸಂಪೂರ್ಣ ವಿವರಣೆ ಕನ್ನಡದಲ್ಲಿ',
    language: 'Kannada',
    rating: 4.9
  },
  {
    id: 3,
    title: 'ನೀಮಾಸ್ತ್ರ: ಬೇವಿನಿಂದ ನೈಸರ್ಗಿಕ ಕೀಟ ನಿಯಂತ್ರಣ',
    titleKn: 'ಸಾವಯವ ಕೀಟ ನಿಯಂತ್ರಣ ವಿಧಾನಗಳು',
    url: 'https://www.youtube.com/watch?v=I8v-zY8hvkM',
    thumbnail: 'https://i.ytimg.com/vi/I8v-zY8hvkM/hqdefault.jpg',
    duration: '10:30',
    views: 6400,
    category: 'pest-control',
    description: 'ಬೇವಿನಿಂದ ಉಚಿತ ನೈಸರ್ಗಿಕ ಕೀಟ ನಿಯಂತ್ರಣ ಮಾಡುವುದು ಹೇಗೆ',
    descriptionKn: 'ಬೇವಿನಿಂದ ಉಚಿತ ನೈಸರ್ಗಿಕ ಕೀಟ ನಿಯಂತ್ರಣ ಮಾಡುವುದು ಹೇಗೆ',
    language: 'Kannada',
    rating: 4.8
  },
  {
    id: 4,
    title: 'Soil Testing In Kannada - ಮಣ್ಣು ಪರೀಕ್ಷೆ ಹೇಗೆ ಮಾಡಬೇಕು?',
    titleKn: 'ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮತ್ತು ಸುಧಾರಣೆ',
    url: 'https://www.youtube.com/watch?v=f3M7VrtTlhY',
    thumbnail: 'https://i.ytimg.com/vi/f3M7VrtTlhY/hqdefault.jpg',
    duration: '09:47',
    views: 27000,
    category: 'soil-health',
    description: 'ಕೃಷಿ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮಾಡುವ ಸರಳ ವಿಧಾನ – ಕನ್ನಡದಲ್ಲಿ',
    descriptionKn: 'ಕೃಷಿ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮಾಡುವ ಸರಳ ವಿಧಾನ – ಕನ್ನಡದಲ್ಲಿ',
    language: 'Kannada',
    rating: 4.7
  },
  {
    id: 5,
    title: 'ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ ಆಧಾರಿತ ಕೃಷಿ ಸಲಹೆಗಳು',
    titleKn: 'ಹವಾಮಾನ ಆಧಾರಿತ ಕೃಷಿ ಸಲಹೆಗಳು',
    url: 'https://www.youtube.com/watch?v=Uwrz7jK0KRA',
    thumbnail: 'https://i.ytimg.com/vi/Uwrz7jK0KRA/hqdefault.jpg',
    duration: '12:00',
    views: 5000,
    category: 'weather',
    description: 'ICAR-KVK ಹಾವೇರಿ – ಹವಾಮಾನ ಆಧಾರಿತ ಕೃಷಿ ಸಲಹೆಗಳು',
    descriptionKn: 'ICAR-KVK ಹಾವೇರಿ – ಹವಾಮಾನ ಆಧಾರಿತ ಕೃಷಿ ಸಲಹೆಗಳು',
    language: 'Kannada',
    rating: 4.6
  },
  {
    id: 6,
    title: 'ಭತ್ತ ಬೆಳೆಯುವ ಈ ಹೊಸ ಐಡಿಯಾ ಯಾವುದು ಗೊತ್ತಾ?',
    titleKn: 'ಜೀರೋ-ಟಿಲ್ / ನವೀನ ಭತ್ತ ಬೆಳೆ ತಂತ್ರಗಳು',
    url: 'https://www.youtube.com/watch?v=0_IbR5RLD5I',
    thumbnail: 'https://i.ytimg.com/vi/0_IbR5RLD5I/hqdefault.jpg',
    duration: '15:00',
    views: 50000,
    category: 'crop-management',
    description: 'SRI / modern paddy cultivation method – ಕನ್ನಡದಲ್ಲಿ',
    descriptionKn: 'SRI / modern paddy cultivation method – ಕನ್ನಡದಲ್ಲಿ',
    language: 'Kannada',
    rating: 4.8
  }
];




  const articles = [
    {
      id: 1,
      title: '10 Tips to Increase Rice Yield',
      titleKn: 'ಅಕ್ಕಿ ಇಳುವರಿ ಹೆಚ್ಚಿಸಲು 10 ಸಲಹೆಗಳು',
      excerpt: 'Proven methods to boost your rice production by 20-30%',
      excerptKn: 'ನಿಮ್ಮ ಅಕ್ಕಿ ಉತ್ಪಾದನೆಯನ್ನು 20-30% ಹೆಚ್ಚಿಸಲು ಸಾಬೀತಾದ ವಿಧಾನಗಳು',
      image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=800&auto=format&fit=crop',
      readTime: '5 min',
      views: 8900,
      category: 'crop-management',
      date: '2 days ago'
    },
    {
      id: 2,
      title: 'Drip vs Sprinkler Irrigation',
      titleKn: 'ಡ್ರಿಪ್ vs ಸ್ಪ್ರಿಂಕ್ಲರ್ ನೀರಾವರಿ',
      excerpt: 'Comprehensive comparison to help you choose the right system',
      excerptKn: 'ಸರಿಯಾದ ವ್ಯವಸ್ಥೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಲು ಸಹಾಯ ಮಾಡುವ ಸಮಗ್ರ ಹೋಲಿಕೆ',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&auto=format&fit=crop',
      readTime: '7 min',
      views: 12300,
      category: 'irrigation',
      date: '3 days ago'
    },
    {
      id: 3,
      title: 'Neem Oil Spray Recipe',
      titleKn: 'ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪಡಿಸುವ ಪಾಕವಿಧಾನ',
      excerpt: 'Effective organic pesticide that actually works',
      excerptKn: 'ನಿಜವಾಗಿಯೂ ಕೆಲಸ ಮಾಡುವ ಪರಿಣಾಮಕಾರಿ ಸಾವಯವ ಕೀಟನಾಶಕ',
      image: 'https://images.unsplash.com/photo-1592419044706-39796d40f98c?w=800&auto=format&fit=crop',
      readTime: '4 min',
      views: 15600,
      category: 'pest-control',
      date: '5 days ago'
    },
    {
      id: 4,
      title: 'Understanding NPK Ratio',
      titleKn: 'NPK ಅನುಪಾತವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು',
      excerpt: 'Simple guide to fertilizer ratios for different crops',
      excerptKn: 'ವಿವಿಧ ಬೆಳೆಗಳಿಗೆ ಗೊಬ್ಬರ ಅನುಪಾತಗಳ ಸರಳ ಮಾರ್ಗದರ್ಶಿ',
      image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&auto=format&fit=crop',
      readTime: '6 min',
      views: 9400,
      category: 'soil-health',
      date: '1 week ago'
    },
    {
      id: 5,
      title: 'Monsoon Preparation Checklist',
      titleKn: 'ಮಾನ್ಸೂನ್ ತಯಾರಿ ಪರಿಶೀಲನಾಪಟ್ಟಿ',
      excerpt: 'Everything you need to prepare for rainy season',
      excerptKn: 'ಮಳೆಗಾಲಕ್ಕೆ ತಯಾರಾಗಲು ನಿಮಗೆ ಬೇಕಾದುದೆಲ್ಲವೂ',
      image: 'https://images.unsplash.com/photo-1504006833117-8886a355efbf?w=800&auto=format&fit=crop',
      readTime: '8 min',
      views: 11800,
      category: 'weather',
      date: '1 week ago'
    },
    {
      id: 6,
      title: 'Composting Guide for Farmers',
      titleKn: 'ರೈತರಿಗಾಗಿ ಗೊಬ್ಬರ ಮಾರ್ಗದರ್ಶಿ',
      excerpt: 'Turn crop residue into valuable organic manure',
      excerptKn: 'ಬೆಳೆ ಕಾಡ್ ಅನ್ನು ಮೌಲ್ಯಯುತ ಸಾವಯವ ಗೊಬ್ಬರವಾಗಿ ಪರಿವರ್ತಿಸಿ',
      image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&auto=format&fit=crop',
      readTime: '10 min',
      views: 14200,
      category: 'soil-health',
      date: '2 weeks ago'
    }
  ];

  const govtSchemes = [
    {
      title: 'PM-KISAN Scheme',
      titleKn: 'ಪಿಎಂ-ಕಿಸಾನ್ ಯೋಜನೆ',
      description: '₹6,000 per year direct income support to farmers',
      descriptionKn: 'ರೈತರಿಗೆ ವರ್ಷಕ್ಕೆ ₹6,000 ನೇರ ಆದಾಯ ಬೆಂಬಲ',
      link: 'https://pmkisan.gov.in',
      icon: '💰'
    },
    {
      title: 'Soil Health Card',
      titleKn: 'ಮಣ್ಣು ಆರೋಗ್ಯ ಕಾರ್ಡ್',
      description: 'Free soil testing and recommendations',
      descriptionKn: 'ಉಚಿತ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮತ್ತು ಶಿಫಾರಸುಗಳು',
      link: 'https://soilhealth.dac.gov.in',
      icon: '🌍'
    },
    {
      title: 'Crop Insurance (PMFBY)',
      titleKn: 'ಬೆಳೆ ವಿಮೆ (PMFBY)',
      description: 'Comprehensive crop insurance at low premium',
      descriptionKn: 'ಕಡಿಮೆ ಪ್ರೀಮಿಯಂನಲ್ಲಿ ಸಮಗ್ರ ಬೆಳೆ ವಿಮೆ',
      link: 'https://pmfby.gov.in',
      icon: '🛡️'
    },
    {
      title: 'Kisan Credit Card',
      titleKn: 'ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್',
      description: 'Easy farm credit at 4% interest',
      descriptionKn: '4% ಬಡ್ಡಿಯಲ್ಲಿ ಸುಲಭ ಕೃಷಿ ಸಾಲ',
      link: 'https://vikaspedia.in/agriculture/policies-and-schemes/kisan-credit-card-kcc',
      icon: '💳'
    }
  ];

  const filteredVideos = videos.filter((video) =>
    (activeTab === 'all' || video.category === activeTab) &&
    (video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.titleKn.includes(searchQuery))
  );

  const filteredArticles = articles.filter((article) =>
    (activeTab === 'all' || article.category === activeTab) &&
    (article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.titleKn.includes(searchQuery))
  );

  const isKannada = i18n.language !== 'en';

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
            {isKannada ? '📚 ಜ್ಞಾನ ಕೇಂದ್ರ' : '📚 Knowledge Hub'}
          </h1>
          <p className="text-slate-400">
            {isKannada
              ? 'ತಜ್ಞರ ವೀಡಿಯೊಗಳು, ಲೇಖನಗಳು ಮತ್ತು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳಿಂದ ಕಲಿಯಿರಿ'
              : 'Learn from expert videos, articles and government schemes'}
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder={
                isKannada
                  ? 'ವೀಡಿಯೊಗಳು ಮತ್ತು ಲೇಖನಗಳನ್ನು ಹುಡುಕಿ...'
                  : 'Search videos and articles...'
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-green-500/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-green-500/50"
            />
          </div>
        </motion.div>

        {/* Categories */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-4">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition-all flex items-center space-x-2 ${
                activeTab === category.id
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                  : 'bg-slate-800/50 text-slate-400 hover:text-white'
              }`}
            >
              <category.icon className="w-4 h-4" />
              <span>{isKannada ? category.nameKn : category.name}</span>
            </button>
          ))}
        </div>

        {/* If nothing found */}
        {filteredVideos.length === 0 && filteredArticles.length === 0 && (
          <div className="mb-8 text-center text-slate-400">
            {isKannada
              ? 'ಫಲಿತಾಂಶಗಳು ಸಿಗಲಿಲ್ಲ. ಬೇರೆ ಪದಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ.'
              : 'No results found. Try a different search term.'}
          </div>
        )}

        {/* Videos Section */}
        {filteredVideos.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center space-x-2">
              <Video className="w-6 h-6 text-green-400" />
              <span>{isKannada ? 'ತಜ್ಞರ ವೀಡಿಯೊಗಳು' : 'Expert Videos'}</span>
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVideos.map((video, index) => (
                <motion.a
                  key={video.id}
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-slate-800/50 border border-green-500/20 rounded-xl overflow-hidden hover:border-green-500/40 transition-all group cursor-pointer block"
                >
                  <div className="relative">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <div className="w-16 h-16 bg-green-500/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-8 h-8 text-white ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 rounded text-xs text-white">
                      {video.duration}
                    </div>
                    <div className="absolute top-2 right-2 px-2 py-1 bg-black/80 rounded text-xs text-white">
                      {video.language}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-white mb-2 line-clamp-2">
                      {isKannada ? video.titleKn : video.title}
                    </h3>
                    <p className="text-sm text-slate-400 mb-3 line-clamp-2">
                      {isKannada ? video.descriptionKn : video.description}
                    </p>
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-1">
                          <Eye className="w-4 h-4" />
                          <span>{video.views.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span>{video.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )}

        {/* Articles Section */}
        {filteredArticles.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center space-x-2">
              <FileText className="w-6 h-6 text-green-400" />
              <span>
                {isKannada ? 'ವೈಶಿಷ್ಟ್ಯಗೊಳಿಸಿದ ಲೇಖನಗಳು' : 'Featured Articles'}
              </span>
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article, index) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-slate-800/50 border border-green-500/20 rounded-xl overflow-hidden hover:border-green-500/40 transition-all cursor-pointer group"
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="p-4">
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{article.readTime}</span>
                      </div>
                      <span>{article.date}</span>
                    </div>
                    <h3 className="font-semibold text-white mb-2 line-clamp-2">
                      {isKannada ? article.titleKn : article.title}
                    </h3>
                    <p className="text-sm text-slate-400 mb-3 line-clamp-2">
                      {isKannada ? article.excerptKn : article.excerpt}
                    </p>
                    <div className="flex items-center space-x-1 text-xs text-slate-400">
                      <Eye className="w-4 h-4" />
                      <span>{article.views.toLocaleString()} views</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Government Schemes */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">
            {isKannada ? '🏛️ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು' : '🏛️ Government Schemes'}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {govtSchemes.map((scheme, index) => (
              <motion.a
                key={index}
                href={scheme.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-800/50 border border-blue-500/30 rounded-xl p-6 hover:border-blue-500/50 transition-all group"
              >
                <div className="text-4xl mb-3">{scheme.icon}</div>
                <h3 className="font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {isKannada ? scheme.titleKn : scheme.title}
                </h3>
                <p className="text-sm text-slate-400">
                  {isKannada ? scheme.descriptionKn : scheme.description}
                </p>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
