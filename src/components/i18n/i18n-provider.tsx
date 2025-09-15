
"use client";

import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import en from '@/lib/locales/en.json';
import hi from '@/lib/locales/hi.json';
import { LANGUAGES, type LanguageCode } from '@/lib/locales/languages';

const translations: Record<LanguageCode, any> = {
  en,
  hi,
  as: en, // Fallback to English
  bn: en, // Fallback to English
  mni: en, // Fallback to English
  lus: en, // Fallback to English
  kha: en, // Fallback to English
  grt: en, // Fallback to English
  nag: en, // Fallback to English
};

interface I18nContextType {
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<LanguageCode>('en');

  const t = (key: string): string => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within an I18nProvider');
  }
  return context;
}
