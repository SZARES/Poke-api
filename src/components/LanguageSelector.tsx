import React, { useEffect, useRef, useState } from 'react';
import { IoLanguageOutline, IoChevronDownOutline } from 'react-icons/io5';
import { useLanguage } from '../context/LanguageContext';
import { SUPPORTED_LANGUAGES, type AppLanguage } from '../i18n/languages';

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = SUPPORTED_LANGUAGES.find((item) => item.code === language)!;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (code: AppLanguage) => {
    setLanguage(code);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="h-9 sm:h-10 pl-2 sm:pl-3 pr-1.5 sm:pr-2.5 rounded-xl flex items-center gap-1.5 bg-bg-surface border border-border-main text-text-title hover:bg-accent-bg cursor-pointer shadow-sm transition-all duration-300"
        aria-label={t.changeLanguage}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <IoLanguageOutline className="w-4.5 h-4.5 text-accent shrink-0" />
        <span className="hidden sm:inline text-xs font-bold tracking-wide">{current.nativeLabel}</span>
        <IoChevronDownOutline
          className={`w-3.5 h-3.5 text-text-muted transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-label={t.changeLanguage}
          className="absolute right-0 mt-2 min-w-[140px] py-1.5 rounded-xl border border-border-main bg-bg-surface shadow-lg shadow-black/10 dark:shadow-black/40 z-50 overflow-hidden"
        >
          {SUPPORTED_LANGUAGES.map((item) => (
            <li key={item.code} role="option" aria-selected={language === item.code}>
              <button
                type="button"
                onClick={() => handleSelect(item.code)}
                className={`w-full px-3.5 py-2 text-left text-sm flex items-center justify-between gap-3 transition-colors duration-200 cursor-pointer ${
                  language === item.code
                    ? 'bg-accent-bg text-accent font-bold'
                    : 'text-text-title hover:bg-accent-bg/60'
                }`}
              >
                <span>{item.label}</span>
                <span className="text-[10px] font-mono font-bold text-text-muted">{item.nativeLabel}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LanguageSelector;
