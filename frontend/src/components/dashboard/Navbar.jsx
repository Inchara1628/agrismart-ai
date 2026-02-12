import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { Search, Bell, Star, ChevronDown } from 'lucide-react';
import LanguageToggle from '../common/LanguageToggle';

const Navbar = () => {
  const { user } = useAuth();
  const { t } = useTranslation();
  const [showProfile, setShowProfile] = useState(false);

  return (
    <nav className="glass border-b border-primary/20 sticky top-0 z-30">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Search Bar */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder={t('common.search') + '...'}
              className="input-neon pl-10 w-full"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Language Toggle */}
          <LanguageToggle />

          {/* Points Display */}
          <div className="flex items-center gap-2 px-4 py-2 glass rounded-lg">
            <Star className="text-primary" size={20} />
            <span className="font-bold text-primary">{user?.totalPoints || 0}</span>
          </div>

          {/* Notifications */}
          <button className="relative p-2 hover:bg-primary/10 rounded-lg transition-all">
            <Bell size={20} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-accent rounded-full"></span>
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center gap-2 px-4 py-2 glass rounded-lg hover:neon-border transition-all"
            >
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-primary font-bold">
                  {user?.name?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="text-left hidden md:block">
                <p className="text-sm font-bold">{user?.name}</p>
                <p className="text-xs text-gray-400">Level {user?.level}</p>
              </div>
              <ChevronDown size={16} />
            </button>

            {showProfile && (
              <div className="absolute right-0 mt-2 w-48 glass rounded-lg overflow-hidden">
                <div className="p-4 border-b border-primary/20">
                  <p className="font-bold">{user?.name}</p>
                  <p className="text-sm text-gray-400">{user?.phone}</p>
                </div>
                <div className="p-2">
                  <button className="w-full text-left px-4 py-2 hover:bg-primary/10 rounded">
                    Profile
                  </button>
                  <button className="w-full text-left px-4 py-2 hover:bg-primary/10 rounded">
                    Settings
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;