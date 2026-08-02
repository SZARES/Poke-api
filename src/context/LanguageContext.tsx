import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { AppLanguage } from '../i18n/languages';
import { getStoredLanguage } from '../i18n/languages';
import { getTranslations } from '../i18n/translations';
import { LanguageContext } from './LanguageContextValue';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<AppLanguage>(getStoredLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((nextLanguage: AppLanguage) => {
    localStorage.setItem('language', nextLanguage);
    document.documentElement.lang = nextLanguage;
    setLanguageState(nextLanguage);
  }, []);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: getTranslations(language),
    }),
    [language, setLanguage]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};
