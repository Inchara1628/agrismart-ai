import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircle,
  Heart,
  Share2,
  Send,
  Image as ImageIcon,
  Search,
  X,
  MessageSquare,
  Clock,
  Eye
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';

const communities = [
  { id: 'rice', name: 'Rice Farmers', icon: '🌾', color: 'from-green-500 to-emerald-600', members: 2847 },
  { id: 'wheat', name: 'Wheat Growers', icon: '🌾', color: 'from-yellow-500 to-orange-600', members: 1923 },
  { id: 'cotton', name: 'Cotton Cultivators', icon: '🌸', color: 'from-pink-500 to-rose-600', members: 1564 },
  { id: 'sugarcane', name: 'Sugarcane Farmers', icon: '🎋', color: 'from-green-600 to-teal-600', members: 1289 },
  { id: 'vegetables', name: 'Vegetable Growers', icon: '🥬', color: 'from-lime-500 to-green-600', members: 3421 },
  { id: 'fruits', name: 'Fruit Orchards', icon: '🍎', color: 'from-red-500 to-pink-600', members: 1876 },
  { id: 'organic', name: 'Organic Farming', icon: '🌱', color: 'from-green-500 to-lime-600', members: 2341 },
  { id: 'dairy', name: 'Dairy Farmers', icon: '🐄', color: 'from-blue-500 to-cyan-600', members: 1654 }
];

// Nice default images for each community (Unsplash)
const defaultImagesByCommunity = {
  rice: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=800&q=80',
  wheat: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
  cotton: 'https://images.unsplash.com/photo-1600423115367-87ea7661684e?w=800&q=80',
  sugarcane: 'https://images.unsplash.com/photo-1605405460104-5be8389a1a0a?w=800&q=80',
  vegetables: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80',
  fruits: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=800&q=80',
  organic: 'https://images.unsplash.com/photo-1447175008436-054170c2e979?w=800&q=80',
  dairy: 'https://images.unsplash.com/photo-1580915411954-282cb1c9c450?w=800&q=80'
};

const initialPosts = [
  {
    id: 1,
    author: 'Ramesh Kumar',
    authorImage: 'https://ui-avatars.com/api/?name=Ramesh+Kumar&background=10b981&color=fff',
    community: 'rice',
    communityName: 'Rice Farmers',
    title: 'Best time for rice transplantation in Karnataka?',
    content:
      "I'm planning to transplant my rice seedlings next week. What's the ideal time considering current weather conditions? Any tips from experienced farmers?",
    image: defaultImagesByCommunity.rice,
    likes: 24,
    comments: 8,
    views: 156,
    timeAgo: '2 hours ago',
    tags: ['transplanting', 'timing', 'karnataka']
  },
  {
    id: 2,
    author: 'Lakshmi Devi',
    authorImage: 'https://ui-avatars.com/api/?name=Lakshmi+Devi&background=ec4899&color=fff',
    community: 'organic',
    communityName: 'Organic Farming',
    title: 'Natural pesticide recipe that works!',
    content:
      'Just tried neem oil + garlic spray on my tomatoes. 100% effective against aphids! Recipe: 5ml neem oil, 3 crushed garlic cloves, 1L water. Spray early morning.',
    image: defaultImagesByCommunity.vegetables,
    likes: 67,
    comments: 15,
    views: 342,
    timeAgo: '5 hours ago',
    tags: ['organic', 'pesticide', 'neem']
  },
  {
    id: 3,
    author: 'Suresh Patil',
    authorImage: 'https://ui-avatars.com/api/?name=Suresh+Patil&background=3b82f6&color=fff',
    community: 'cotton',
    communityName: 'Cotton Cultivators',
    title: 'Cotton prices expected to rise 15% this season',
    content:
      'According to latest market reports, cotton prices are expected to increase by 15% due to high demand and lower production in neighboring states. Good news for us!',
    image: defaultImagesByCommunity.cotton,
    likes: 45,
    comments: 12,
    views: 289,
    timeAgo: '1 day ago',
    tags: ['market', 'prices', 'news']
  },
  {
    id: 4,
    author: 'Anjali Reddy',
    authorImage: 'https://ui-avatars.com/api/?name=Anjali+Reddy&background=f59e0b&color=fff',
    community: 'vegetables',
    communityName: 'Vegetable Growers',
    title: 'Drip irrigation setup - Cost breakdown',
    content:
      'Installed drip irrigation on 2 acres. Total cost: ₹85,000. Water saving: 40%. Yield increased by 25%. ROI in 2 years. Worth every rupee!',
    image: defaultImagesByCommunity.vegetables,
    likes: 89,
    comments: 23,
    views: 567,
    timeAgo: '2 days ago',
    tags: ['irrigation', 'drip', 'investment']
  },
  {
    id: 5,
    author: 'Mohan Singh',
    authorImage: 'https://ui-avatars.com/api/?name=Mohan+Singh&background=8b5cf6&color=fff',
    community: 'wheat',
    communityName: 'Wheat Growers',
    title: 'Yellow rust alert in wheat crops',
    content:
      'Noticed yellow rust symptoms in my wheat field. Applied propiconazole spray. Please check your crops regularly. Early detection is key!',
    image: defaultImagesByCommunity.wheat,
    likes: 34,
    comments: 11,
    views: 234,
    timeAgo: '3 days ago',
    tags: ['disease', 'wheat', 'alert']
  }
];

export default function CommunityPage() {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState('all');
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', content: '', community: 'rice' });
  const [selectedImage, setSelectedImage] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [joinedCommunities, setJoinedCommunities] = useState([]);

  // Load joined communities & posts from localStorage
  useEffect(() => {
    const communitiesFromStorage = JSON.parse(localStorage.getItem('joinedCommunities') || '[]');
    setJoinedCommunities(communitiesFromStorage);

    const savedPosts = JSON.parse(localStorage.getItem('communityPosts') || 'null');
    if (savedPosts && Array.isArray(savedPosts)) {
      setPosts(savedPosts);
    }
  }, []);

  const [posts, setPosts] = useState(initialPosts);

  // Persist posts in localStorage
  useEffect(() => {
    localStorage.setItem('communityPosts', JSON.stringify(posts));
  }, [posts]);

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeTab === 'all') return matchesSearch;
    if (activeTab === 'my-communities') return matchesSearch && joinedCommunities.includes(post.community);
    return matchesSearch && post.community === activeTab;
  });

  const handleCreatePost = () => {
    if (!newPost.title.trim() || !newPost.content.trim()) return;

    const communityData = communities.find((c) => c.id === newPost.community) || communities[0];

    const post = {
      id: posts.length ? Math.max(...posts.map((p) => p.id)) + 1 : 1,
      author: user?.name || 'You',
      authorImage: `https://ui-avatars.com/api/?name=${encodeURIComponent(
        user?.name || 'You'
      )}&background=10b981&color=fff`,
      community: newPost.community,
      communityName: communityData.name,
      title: newPost.title.trim(),
      content: newPost.content.trim(),
      image: selectedImage || defaultImagesByCommunity[newPost.community] || null,
      likes: 0,
      comments: 0,
      views: 1,
      timeAgo: 'Just now',
      tags: []
    };

    setPosts([post, ...posts]);
    setNewPost({ title: '', content: '', community: communityData.id });
    setSelectedImage(null);
    setShowCreatePost(false);
  };

  const handleLikePost = (postId) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              likes: post.likes + 1
            }
          : post
      )
    );
  };

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result;
        setSelectedImage(typeof result === 'string' ? result : result ? String(result) : null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSharePost = (post) => {
    const url = `${window.location.origin}${window.location.pathname}#post-${post.id}`;
    const shareText = `${post.title} - ${post.content.slice(0, 120)}...`;

    if (typeof navigator !== 'undefined' && navigator.share) {
      navigator
        .share({
          title: post.title,
          text: shareText,
          url
        })
        .catch(() => {
          // silently ignore if user cancels
        });
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      alert(i18n.language === 'en' ? 'Post link copied to clipboard!' : 'ಪೋಸ್ಟ್ ಲಿಂಕ್ ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ನಕಲಿಸಲಾಗಿದೆ!');
    } else {
      alert(url);
    }
  };

  const communitiesForTabs = communities;
  const communitiesForSelect =
    joinedCommunities.length > 0
      ? communities.filter((c) => joinedCommunities.includes(c.id))
      : communities;

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Hero Header */}
        <div className="relative overflow-hidden rounded-2xl border border-green-500/30 bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-900 p-6 sm:p-8">
          <div className="max-w-xl">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
              {i18n.language === 'en' ? 'Community Forum' : 'ಸಮುದಾಯ ವೇದಿಕೆ'}
            </h1>
            <p className="text-slate-300 mb-4">
              {i18n.language === 'en'
                ? 'Ask questions, share your experience, and learn from thousands of farmers like you.'
                : 'ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ, ನಿಮ್ಮ ಅನುಭವ ಹಂಚಿಕೊಳ್ಳಿ ಮತ್ತು ಸಾವಿರಾರು ರೈತರಿಂದ ಕಲಿಯಿರಿ.'}
            </p>
            <button
              onClick={() => setShowCreatePost(true)}
              className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-green-500/50 transition-all flex items-center space-x-2"
            >
              <Send className="w-5 h-5" />
              <span>{i18n.language === 'en' ? 'Create Post' : 'ಪೋಸ್ಟ್ ರಚಿಸಿ'}</span>
            </button>
          </div>

          <div className="hidden sm:block absolute right-0 bottom-0 opacity-60 pointer-events-none">
            {/* Decorative farming image background */}
            <img
              src="https://images.unsplash.com/photo-1599059813304-11265ba4b7ce?w=900&q=80"
              alt="Farmers Community"
              className="w-72 h-48 object-cover rounded-tl-3xl"
            />
          </div>
        </div>

        {/* Search */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder={i18n.language === 'en' ? 'Search posts...' : 'ಪೋಸ್ಟ್‌ಗಳನ್ನು ಹುಡುಕಿ...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-green-500/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-green-500/50"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition-all ${
              activeTab === 'all'
                ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                : 'bg-slate-800/50 text-slate-400 hover:text-white'
            }`}
          >
            {i18n.language === 'en' ? 'All Posts' : 'ಎಲ್ಲಾ ಪೋಸ್ಟ್‌ಗಳು'}
          </button>

          <button
            onClick={() => setActiveTab('my-communities')}
            className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition-all ${
              activeTab === 'my-communities'
                ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                : 'bg-slate-800/50 text-slate-400 hover:text-white'
            }`}
          >
            {i18n.language === 'en' ? 'My Communities' : 'ನನ್ನ ಸಮುದಾಯಗಳು'}
          </button>

          {communitiesForTabs.map((community) => (
            <button
              key={community.id}
              onClick={() => setActiveTab(community.id)}
              className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition-all flex items-center space-x-2 ${
                activeTab === community.id
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                  : 'bg-slate-800/50 text-slate-400 hover:text-white'
              }`}
            >
              <span>{community.icon}</span>
              <span>{community.name}</span>
            </button>
          ))}
        </div>

        {/* Posts Feed */}
        <div className="space-y-4">
          {filteredPosts.length === 0 ? (
            <div className="bg-slate-800/50 border border-green-500/20 rounded-xl p-12 text-center">
              <MessageCircle className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400">
                {i18n.language === 'en'
                  ? 'No posts found. Be the first to post!'
                  : 'ಯಾವುದೇ ಪೋಸ್ಟ್‌ಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಮೊದಲು ಪೋಸ್ಟ್ ಮಾಡಿ!'}
              </p>
            </div>
          ) : (
            filteredPosts.map((post, index) => (
              <motion.div
                key={post.id}
                id={`post-${post.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-slate-800/50 border border-green-500/20 rounded-xl overflow-hidden hover:border-green-500/40 transition-all"
              >
                {/* Post Header */}
                <div className="p-6 pb-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src={post.authorImage}
                        alt={post.author}
                        className="w-12 h-12 rounded-full border-2 border-green-500/50"
                      />
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold text-white">{post.author}</h3>
                          <span className="px-2 py-0.5 bg-green-500/20 border border-green-500/30 rounded text-xs text-green-400">
                            {post.communityName}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-slate-400">
                          <Clock className="w-3 h-3" />
                          <span>{post.timeAgo}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <h2 className="text-xl font-bold text-white mb-3">{post.title}</h2>
                  <p className="text-slate-300 mb-4 leading-relaxed">{post.content}</p>

                  {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-slate-900/50 border border-green-500/20 rounded-full text-xs text-green-400"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Post Image */}
                {post.image && (
                  <div className="px-6 pb-4">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                  </div>
                )}

                {/* Post Actions */}
                <div className="px-6 py-4 border-t border-slate-700/50 flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <button
                      onClick={() => handleLikePost(post.id)}
                      className="flex items-center space-x-2 text-slate-400 hover:text-red-400 transition-colors group"
                    >
                      <Heart className="w-5 h-5 group-hover:fill-current" />
                      <span>{post.likes}</span>
                    </button>
                    <button className="flex items-center space-x-2 text-slate-400 hover:text-blue-400 transition-colors">
                      <MessageSquare className="w-5 h-5" />
                      <span>{post.comments}</span>
                    </button>
                    <div className="flex items-center space-x-2 text-slate-400">
                      <Eye className="w-5 h-5" />
                      <span>{post.views}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleSharePost(post)}
                    className="flex items-center space-x-2 text-slate-400 hover:text-green-400 transition-colors"
                  >
                    <Share2 className="w-5 h-5" />
                    <span className="hidden sm:inline">
                      {i18n.language === 'en' ? 'Share' : 'ಹಂಚಿಕೊಳ್ಳಿ'}
                    </span>
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Create Post Modal */}
      <AnimatePresence>
        {showCreatePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowCreatePost(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900 border border-green-500/30 rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">
                  {i18n.language === 'en' ? 'Create Post' : 'ಪೋಸ್ಟ್ ರಚಿಸಿ'}
                </h2>
                <button
                  onClick={() => setShowCreatePost(false)}
                  className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">
                    {i18n.language === 'en' ? 'Community' : 'ಸಮುದಾಯ'}
                  </label>
                  <select
                    value={newPost.community}
                    onChange={(e) => setNewPost({ ...newPost, community: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-800 border border-green-500/20 rounded-lg text-white focus:outline-none focus:border-green-500/50"
                  >
                    {communitiesForSelect.map((community) => (
                      <option key={community.id} value={community.id}>
                        {community.icon} {community.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">
                    {i18n.language === 'en' ? 'Title' : 'ಶೀರ್ಷಿಕೆ'}
                  </label>
                  <input
                    type="text"
                    value={newPost.title}
                    onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                    placeholder={
                      i18n.language === 'en'
                        ? "What's on your mind?"
                        : 'ನಿಮ್ಮ ಮನಸ್ಸಿನಲ್ಲಿ ಏನಿದೆ?'
                    }
                    className="w-full px-4 py-3 bg-slate-800 border border-green-500/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-green-500/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">
                    {i18n.language === 'en' ? 'Content' : 'ವಿಷಯ'}
                  </label>
                  <textarea
                    value={newPost.content}
                    onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                    placeholder={
                      i18n.language === 'en'
                        ? 'Share your thoughts, questions, or experiences...'
                        : 'ನಿಮ್ಮ ಆಲೋಚನೆಗಳು, ಪ್ರಶ್ನೆಗಳು ಅಥವಾ ಅನುಭವಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ...'
                    }
                    rows={5}
                    className="w-full px-4 py-3 bg-slate-800 border border-green-500/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-green-500/50 resize-none"
                  />
                </div>

                {selectedImage && (
                  <div className="relative">
                    <img
                      src={selectedImage}
                      alt="Selected"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => setSelectedImage(null)}
                      className="absolute top-2 right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                  <label className="flex items-center space-x-2 px-4 py-2 bg-slate-800 border border-green-500/20 rounded-lg text-slate-400 hover:text-white hover:border-green-500/50 transition-all cursor-pointer">
                    <ImageIcon className="w-5 h-5" />
                    <span>{i18n.language === 'en' ? 'Add Image' : 'ಚಿತ್ರ ಸೇರಿಸಿ'}</span>
                    <input type="file" accept="image/*" onChange={handleImageSelect} className="hidden" />
                  </label>

                  <button
                    onClick={handleCreatePost}
                    disabled={!newPost.title.trim() || !newPost.content.trim()}
                    className="px-6 py-2.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-green-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{i18n.language === 'en' ? 'Post' : 'ಪೋಸ್ಟ್ ಮಾಡಿ'}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
