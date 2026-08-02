import React, { useEffect, useRef, useState, useCallback } from 'react';
import { IoArrowUpOutline } from 'react-icons/io5';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  /**
   * Manual smooth scroll with requestAnimationFrame.
   * Guarantees smooth animation across all browsers,
   * even when `overflow-y: scroll` on <body> breaks
   * native `window.scrollTo({ behavior: 'smooth' })`.
   */
  const scrollToTop = useCallback(() => {
    const startY = window.scrollY || document.documentElement.scrollTop;
    const duration = 900;
    const startTime = performance.now();

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      const newY = startY * (1 - eased);

      window.scrollTo(0, newY);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="mt-12 sm:mt-20 border-t-2 sm:border-t-4 border-blue-400 dark:border-slate-800 bg-bg-surface/80 backdrop-blur-sm"
    >
      {/* Main Footer Content — centered, single column */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-8 sm:py-12 text-center">
        <div className="flex flex-col items-center gap-6 sm:gap-8">

          {/* Brand & Quote */}
          <div
            className={`flex flex-col items-center gap-4 transition-all duration-700 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="pokebola-container relative cursor-pointer">
                <div className="pokebola-scale">
                  <div className="pokebola">
                    <div className="pokebola-botao"></div>
                  </div>
                </div>
              </div>
              <span className="text-xl sm:text-2xl font-display pokemon-title-stroke text-yellow-400">
                PokéAPI
              </span>
            </div>

            {/* Quote */}
            <blockquote className="max-w-md">
              <p className="text-lg sm:text-xl font-display font-bold text-slate-700 dark:text-slate-200 leading-relaxed italic">
                &ldquo;{t.footerQuote}&rdquo;
              </p>
            </blockquote>

            {/* Tagline */}
            <p className="text-xs sm:text-sm text-text-muted max-w-sm leading-relaxed">
              {t.footerTagline}
            </p>
          </div>

          {/* Back to Top Button */}
          <div
            className={`transition-all duration-700 ease-out delay-150 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <button
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-bg-elevated border-2 border-border-main hover:border-yellow-400 dark:hover:border-yellow-500 hover:bg-accent-bg transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md active:scale-95"
            >
              <IoArrowUpOutline className="w-5 h-5 text-text-muted group-hover:text-accent group-hover:-translate-y-1 transition-all duration-300" />
              <span className="text-sm font-bold text-text-muted group-hover:text-accent">
                {t.footerBackToTop}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className={`border-t border-border-main bg-bg-main/50 transition-all duration-700 ease-out delay-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-3 sm:py-4 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
          <p className="text-[10px] sm:text-xs text-text-muted font-medium">
            {t.footer(year)}
          </p>
          <span className="hidden sm:inline text-text-muted text-[10px]">·</span>
          <p className="text-[10px] sm:text-xs text-text-muted">
            Data by{' '}
            <a
              href="https://pokeapi.co"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              PokéAPI
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
