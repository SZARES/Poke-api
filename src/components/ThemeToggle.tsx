import React from 'react';
import { IoSunnyOutline, IoMoonOutline } from 'react-icons/io5';
import { useTheme } from '../hooks/useTheme';

export const ThemeToggle: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center bg-bg-surface border border-border-main text-text-title hover:bg-accent-bg cursor-pointer shadow-sm transition-all duration-300"
      aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
    >
      {isDark ? (
        <IoSunnyOutline className="w-5 h-5 text-amber-400 transition-transform duration-300 rotate-0 hover:rotate-12" />
      ) : (
        <IoMoonOutline className="w-5 h-5 text-indigo-500 transition-transform duration-300 rotate-0 hover:-rotate-12" />
      )}
    </button>
  );
};

export default ThemeToggle;
