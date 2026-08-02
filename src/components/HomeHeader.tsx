import React from 'react';
import HeaderActions from './HeaderActions';
import { useLanguage } from '../hooks/useLanguage';

export const HomeHeader: React.FC = () => {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-sky-400 via-blue-400 to-blue-500 dark:from-slate-950 dark:to-slate-900 shadow-lg border-b-4 border-blue-500 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-3 group min-w-0">
          {/* Pokéball Logo */}
          <div className="pokebola-container relative group-hover:rotate-180 transition-transform duration-500 cursor-pointer flex-shrink-0">
            <div className="pokebola-scale">
              <div className="pokebola">
                <div className="pokebola-botao"></div>
              </div>
            </div>
          </div>
          <h1 className="text-lg sm:text-2xl md:text-3xl tracking-wide select-none pokemon-title-stroke text-yellow-400 truncate">
            {t.appTitle}
          </h1>
        </div>

        <div className="flex-shrink-0">
          <HeaderActions />
        </div>
      </div>
    </header>
  );
};

export default HomeHeader;
