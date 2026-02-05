// eslint-disable-next-line no-unused-vars
import { createContext, useContext, useState, useEffect } from 'react';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import storageService from '../services/storage';
import { LANGUAGES } from '../utils/constants';

// Import translations
import en from '../locales/en.json';
import si from '../locales/si.json';

// Initialize i18next
i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      si: { translation: si },
    },
    lng: storageService.getLanguage() || 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

const LanguageContext = createContext(null);

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState(
    storageService.getLanguage() || 'en'
  );

  // Change language
  const changeLanguage = (languageCode) => {
    i18n.changeLanguage(languageCode);
    setCurrentLanguage(languageCode);
    storageService.setLanguage(languageCode);
  };

  // Toggle between English and Sinhala
  const toggleLanguage = () => {
    const newLanguage = currentLanguage === 'en' ? 'si' : 'en';
    changeLanguage(newLanguage);
  };

  // Get current language object
  const getCurrentLanguage = () => {
    return LANGUAGES.find(lang => lang.code === currentLanguage);
  };

  // Translate function (shorthand)
  const t = (key, options) => {
    return i18n.t(key, options);
  };

  const value = {
    currentLanguage,
    changeLanguage,
    toggleLanguage,
    getCurrentLanguage,
    t,
    languages: LANGUAGES,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageContext;