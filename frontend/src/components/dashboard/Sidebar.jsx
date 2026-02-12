import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Home,
  Cloud,
  Leaf,
  Activity,
  Droplets,
  DollarSign,
  Sprout,
  Users,
  Trophy,
  BookOpen,
  Flame,
  User,
  Settings,
  LogOut,
  FileText
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';

export default function Sidebar({ isMobileOpen, closeMobile }) {
  const { t, i18n } = useTranslation();
  const { logout } = useAuth();

  const menuItems = [
    {
      name: 'Dashboard',
      nameKn: 'ಮುಖಪುಟ',
      icon: Home,
      path: '/dashboard',
      color: 'text-green-400'
    },
    {
      name: 'Weather',
      nameKn: 'ಹವಾಮಾನ',
      icon: Cloud,
      path: '/weather',
      color: 'text-blue-400'
    },
    {
      name: 'Crop Recommendation',
      nameKn: 'ಬೆಳೆ ಶಿಫಾರಸು',
      icon: Leaf,
      path: '/crops',
      color: 'text-green-400'
    },
    {
      name: 'Disease Detection',
      nameKn: 'ರೋಗ ಪತ್ತೆ',
      icon: Activity,
      path: '/disease',
      color: 'text-red-400'
    },
    {
      name: 'Irrigation',
      nameKn: 'ನೀರಾವರಿ',
      icon: Droplets,
      path: '/irrigation',
      color: 'text-cyan-400'
    },
    {
      name: 'Market Prices',
      nameKn: 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು',
      icon: DollarSign,
      path: '/market',
      color: 'text-yellow-400'
    },
    {
      name: 'Government Schemes',
      nameKn: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
      icon: FileText,
      path: '/schemes',
      color: 'text-emerald-400'
    },
    {
      name: 'Stubble Burning',
      nameKn: 'ಕಾಡ್ ಸುಡುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
      icon: Flame,
      path: '/stubble',
      color: 'text-orange-400'
    },
    {
      name: 'Sustainability',
      nameKn: 'ಸುಸ್ಥಿರತೆ',
      icon: Sprout,
      path: '/sustainability',
      color: 'text-lime-400'
    },
    {
      name: 'Community',
      nameKn: 'ಸಮುದಾಯ',
      icon: Users,
      path: '/community',
      color: 'text-purple-400'
    },
    {
      name: 'Knowledge Hub',
      nameKn: 'ಜ್ಞಾನ ಕೇಂದ್ರ',
      icon: BookOpen,
      path: '/knowledge',
      color: 'text-indigo-400'
    },
    {
      name: 'Gamification',
      nameKn: 'ಆಟ ವ್ಯವಸ್ಥೆ',
      icon: Trophy,
      path: '/gamification',
      color: 'text-amber-400'
    },
    {
      name: 'Profile',
      nameKn: 'ಪ್ರೊಫೈಲ್',
      icon: User,
      path: '/profile',
      color: 'text-pink-400'
    },
    {
      name: 'Settings',
      nameKn: 'ಸೆಟ್ಟಿಂಗ್ಸ್',
      icon: Settings,
      path: '/settings',
      color: 'text-slate-400'
    }
  ];

  const handleLogout = () => {
    logout();
    closeMobile && closeMobile();
  };

  return (
    <aside
      className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-slate-900/95 backdrop-blur-lg border-r border-green-500/20 z-40 transform transition-transform duration-300 ${
        isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}
    >
      <div className="h-full flex flex-col overflow-y-auto">
        {/* Logo */}
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-green-500/50">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">AgriSmart AI</h1>
              <p className="text-xs text-slate-400">Smart Farming</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.path}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <NavLink
                to={item.path}
                onClick={closeMobile}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all group ${
                    isActive
                      ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/50 text-white'
                      : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon
                      className={`w-5 h-5 ${
                        isActive ? 'text-green-400' : `${item.color} group-hover:text-green-400`
                      }`}
                    />
                    <span className="font-medium">
                      {i18n.language === 'en' ? item.name : item.nameKn}
                    </span>
                  </>
                )}
              </NavLink>
            </motion.div>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg hover:bg-red-500/20 hover:border-red-500/50 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">
              {i18n.language === 'en' ? 'Logout' : 'ಲಾಗ್ಔಟ್'}
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}
