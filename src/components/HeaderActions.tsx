import React from 'react';
import LanguageSelector from './LanguageSelector';
import ThemeToggle from './ThemeToggle';

export const HeaderActions: React.FC = () => {
  return (
    <div className="flex items-center gap-2">
      <LanguageSelector />
      <ThemeToggle />
    </div>
  );
};

export default HeaderActions;
