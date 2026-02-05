import React from 'react';
import { FiGlobe } from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';

const LanguageSwitcher = ({ className = '' }) => {
  const { currentLanguage, toggleLanguage, languages } = useLanguage();

  const currentLang = languages.find(lang => lang.code === currentLanguage);

  return (
    <button
      onClick={toggleLanguage}
      className={`
        flex items-center space-x-2 px-3 py-2 rounded-lg 
        text-gray-700 hover:bg-gray-100 transition-colors
        ${className}
      `}
      title={`Switch to ${currentLanguage === 'en' ? 'Sinhala' : 'English'}`}
    >
      <FiGlobe size={18} />
      <span className="text-sm font-medium">
        {currentLang?.nativeName}
      </span>
    </button>
  );
};

export default LanguageSwitcher;