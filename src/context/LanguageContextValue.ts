import { createContext } from 'react';
import type { AppLanguage } from '../i18n/languages';
import type { Translations } from '../i18n/translations';

export interface LanguageContextValue {
  language: AppLanguage;
  setLanguage: (language: AppLanguage) => void;
  t: Translations;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);
