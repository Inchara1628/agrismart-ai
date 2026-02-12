import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

const LanguageToggle = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'kn' : 'en';
    i18n.changeLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-2 px-4 py-2 rounded-lg glass hover:neon-border transition-all"
      title="Change Language"
    >
      <Globe size={20} className="text-primary" />
      <span className="font-bold text-primary">
        {i18n.language === 'en' ? 'ಕನ್ನಡ' : 'English'}
      </span>
    </button>
  );
};

export default LanguageToggle;