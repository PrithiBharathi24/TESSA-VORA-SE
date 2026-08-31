import React, { createContext, useState } from 'react';
import en from '../translations/en';
import ta from '../translations/ta';

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('en'); // 'en', 'ta', 'tanglish'

  const translations = { en, ta, tanglish: en };

  const t = (key) => {
    return translations[lang]?.[key] || translations.en[key] || key;
  };

  const switchLanguage = (newLang) => {
    setLang(newLang);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang: switchLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
