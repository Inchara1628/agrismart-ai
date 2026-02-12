// ============================================
// SettingsPage.jsx
// ============================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings as SettingsIcon,
  Globe,
  Bell,
  Moon,
  Sun,
  Lock,
  Shield,
  HelpCircle,
  Info,
  Mail,
  Trash2,
  Download
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

const SettingsPage = () => {
  const { t, i18n } = useTranslation();
  const [notifications, setNotifications] = useState({
    weather: true,
    market: true,
    community: false,
    updates: true
  });
  const [theme, setTheme] = useState('dark');

  const settingsSections = [
    {
      title: 'Language',
      titleKn: 'ಭಾಷೆ',
      icon: Globe,
      items: [
        {
          label: 'App Language',
          labelKn: 'ಅಪ್ಲಿಕೇಶನ್ ಭಾಷೆ',
          value: i18n.language === 'en' ? 'English' : 'ಕನ್ನಡ',
          action: () => i18n.changeLanguage(i18n.language === 'en' ? 'kn' : 'en')
        }
      ]
    },
    {
      title: 'Notifications',
      titleKn: 'ಅಧಿಸೂಚನೆಗಳು',
      icon: Bell,
      items: [
        {
          label: 'Weather Alerts',
          labelKn: 'ಹವಾಮಾನ ಎಚ್ಚರಿಕೆಗಳು',
          toggle: true,
          value: notifications.weather,
          onChange: (val) => setNotifications({ ...notifications, weather: val })
        },
        {
          label: 'Market Price Updates',
          labelKn: 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ನವೀಕರಣಗಳು',
          toggle: true,
          value: notifications.market,
          onChange: (val) => setNotifications({ ...notifications, market: val })
        },
        {
          label: 'Community Posts',
          labelKn: 'ಸಮುದಾಯ ಪೋಸ್ಟ್‌ಗಳು',
          toggle: true,
          value: notifications.community,
          onChange: (val) => setNotifications({ ...notifications, community: val })
        },
        {
          label: 'App Updates',
          labelKn: 'ಅಪ್ಲಿಕೇಶನ್ ನವೀಕರಣಗಳು',
          toggle: true,
          value: notifications.updates,
          onChange: (val) => setNotifications({ ...notifications, updates: val })
        }
      ]
    },
    {
      title: 'Privacy & Security',
      titleKn: 'ಗೌಪ್ಯತೆ ಮತ್ತು ಭದ್ರತೆ',
      icon: Shield,
      items: [
        {
          label: 'Change Password',
          labelKn: 'ಪಾಸ್ವರ್ಡ್ ಬದಲಾಯಿಸಿ',
          icon: Lock,
          action: () => alert('Password change feature')
        },
        {
          label: 'Privacy Policy',
          labelKn: 'ಗೌಪ್ಯತೆ ನೀತಿ',
          icon: Info,
          action: () => window.open('/privacy', '_blank')
        }
      ]
    },
    {
      title: 'Support',
      titleKn: 'ಬೆಂಬಲ',
      icon: HelpCircle,
      items: [
        {
          label: 'Help Center',
          labelKn: 'ಸಹಾಯ ಕೇಂದ್ರ',
          icon: HelpCircle,
          action: () => window.open('/help', '_blank')
        },
        {
          label: 'Contact Us',
          labelKn: 'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ',
          icon: Mail,
          action: () => window.open('mailto:support@agrismart.ai')
        }
      ]
    },
    {
      title: 'Data',
      titleKn: 'ಡೇಟಾ',
      icon: Download,
      items: [
        {
          label: 'Download My Data',
          labelKn: 'ನನ್ನ ಡೇಟಾ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
          icon: Download,
          action: () => alert('Data download feature')
        },
        {
          label: 'Delete Account',
          labelKn: 'ಖಾತೆ ಅಳಿಸಿ',
          icon: Trash2,
          danger: true,
          action: () => {
            if (confirm('Are you sure you want to delete your account?')) {
              alert('Account deletion feature');
            }
          }
        }
      ]
    }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-3xl font-bold text-white mb-2">
            {i18n.language === 'en' ? 'Settings' : 'ಸೆಟ್ಟಿಂಗ್ಸ್'}
          </h1>
          <p className="text-slate-400">
            {i18n.language === 'en'
              ? 'Manage your app preferences and account settings'
              : 'ನಿಮ್ಮ ಅಪ್ಲಿಕೇಶನ್ ಆದ್ಯತೆಗಳು ಮತ್ತು ಖಾತೆ ಸೆಟ್ಟಿಂಗ್ಸ್ ನಿರ್ವಹಿಸಿ'}
          </p>
        </motion.div>

        <div className="space-y-6">
          {settingsSections.map((section, sectionIndex) => (
            <motion.div
              key={sectionIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: sectionIndex * 0.1 }}
              className="bg-slate-800/50 border border-green-500/20 rounded-xl p-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                  <section.icon className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">
                  {i18n.language === 'en' ? section.title : section.titleKn}
                </h2>
              </div>

              <div className="space-y-3">
                {section.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg hover:bg-slate-900/70 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      {item.icon && (
                        <item.icon
                          className={`w-5 h-5 ${
                            item.danger ? 'text-red-400' : 'text-slate-400'
                          }`}
                        />
                      )}
                      <div>
                        <div
                          className={`font-medium ${
                            item.danger ? 'text-red-400' : 'text-white'
                          }`}
                        >
                          {i18n.language === 'en' ? item.label : item.labelKn}
                        </div>
                        {item.value && !item.toggle && (
                          <div className="text-sm text-slate-400">{item.value}</div>
                        )}
                      </div>
                    </div>

                    {item.toggle ? (
                      <button
                        onClick={() => item.onChange(!item.value)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          item.value ? 'bg-green-500' : 'bg-slate-700'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            item.value ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    ) : (
                      <button
                        onClick={item.action}
                        className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                          item.danger
                            ? 'bg-red-500/10 border border-red-500/50 text-red-400 hover:bg-red-500/20'
                            : 'bg-slate-800 border border-green-500/30 text-green-400 hover:bg-slate-700'
                        }`}
                      >
                        {i18n.language === 'en' ? 'Open' : 'ತೆರೆಯಿರಿ'}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* App Version */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-slate-500 text-sm mt-8"
        >
          AgriSmart AI v1.0.0 • Made with ❤️ for Farmers
        </motion.div>
      </div>
    </div>
  );
};

export default SettingsPage;
