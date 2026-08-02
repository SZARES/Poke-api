import { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContextValue';
import type { LanguageContextValue } from '../context/LanguageContextValue';

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
