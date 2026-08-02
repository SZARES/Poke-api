import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const PokeSpinner: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col justify-center items-center py-12 gap-4">
      <div className="relative w-16 h-16 animate-spin">
        {/* Top half: Red */}
        <div className="absolute top-0 left-0 w-full h-8 bg-rose-500 rounded-t-full border-4 border-slate-900 dark:border-slate-800"></div>
        {/* Bottom half: White */}
        <div className="absolute bottom-0 left-0 w-full h-8 bg-white rounded-b-full border-4 border-slate-900 dark:border-slate-800"></div>
        {/* Middle Line */}
        <div className="absolute top-[30px] left-0 w-full h-1 bg-slate-900 dark:bg-slate-800"></div>
        {/* Center Button Outer */}
        <div className="absolute top-[20px] left-[20px] w-6 h-6 bg-slate-900 dark:bg-slate-800 rounded-full flex items-center justify-center">
          {/* Center Button Inner */}
          <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
        </div>
      </div>
      <p className="text-slate-500 dark:text-slate-400 font-medium animate-pulse text-sm">
        {t.loadingPokedex}
      </p>
    </div>
  );
};

// Skeleton Loader for Cards Grid
export const CardSkeletonList: React.FC<{ count?: number }> = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-6 w-full">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/50 rounded-2xl sm:rounded-3xl p-3 sm:p-4 flex flex-col items-center gap-2 sm:gap-3 animate-pulse h-[180px] sm:h-[220px]"
        >
          {/* Image Skeleton */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-slate-200 dark:bg-slate-800"></div>
          {/* ID Skeleton */}
          <div className="w-8 sm:w-10 h-3 sm:h-4 rounded bg-slate-200 dark:bg-slate-800"></div>
          {/* Name Skeleton */}
          <div className="w-16 sm:w-20 h-4 sm:h-5 rounded bg-slate-200 dark:bg-slate-800"></div>
          {/* Types Skeleton */}
          <div className="flex gap-1 sm:gap-1.5 justify-center w-full">
            <div className="w-12 sm:w-14 h-4 sm:h-5 rounded-full bg-slate-200 dark:bg-slate-800"></div>
            <div className="w-12 sm:w-14 h-4 sm:h-5 rounded-full bg-slate-200 dark:bg-slate-800"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Skeleton Loader for Featured Carousel
export const CarouselSkeleton: React.FC = () => {
  return (
    <div className="w-full bg-slate-50 dark:bg-slate-900/40 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 animate-pulse flex flex-col-reverse md:flex-row items-center gap-4 sm:gap-6 md:gap-12 min-h-[280px] sm:min-h-[300px]">
      <div className="flex-1 space-y-3 sm:space-y-4 w-full">
        <div className="w-16 sm:w-20 h-4 sm:h-5 bg-slate-200 dark:bg-slate-800 rounded"></div>
        <div className="w-2/3 h-6 sm:h-8 bg-slate-200 dark:bg-slate-800 rounded"></div>
        <div className="flex gap-2">
          <div className="w-14 sm:w-16 h-5 sm:h-6 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
          <div className="w-14 sm:w-16 h-5 sm:h-6 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
        </div>
        <div className="w-full h-10 sm:h-12 bg-slate-200 dark:bg-slate-800 rounded-lg"></div>
        <div className="w-28 sm:w-32 h-8 sm:h-10 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
      </div>
      <div className="w-36 h-36 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full bg-slate-200 dark:bg-slate-800 flex-shrink-0"></div>
    </div>
  );
};

// Skeleton Loader for Pokemon Details Page
export const DetailSkeleton: React.FC = () => {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 sm:space-y-8 animate-pulse p-3 sm:p-4">
      {/* Header Back Button */}
      <div className="w-20 sm:w-24 h-6 sm:h-8 bg-slate-200 dark:bg-slate-800 rounded"></div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Visual Card Section */}
        <div className="lg:col-span-5 border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/50 rounded-2xl sm:rounded-3xl p-4 sm:p-8 flex flex-col items-center gap-4 sm:gap-6 h-[320px] sm:h-[400px]">
          <div className="w-32 h-32 sm:w-40 sm:h-40 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
          <div className="w-20 sm:w-24 h-5 sm:h-6 bg-slate-200 dark:bg-slate-800 rounded"></div>
          <div className="w-28 sm:w-36 h-6 sm:h-8 bg-slate-200 dark:bg-slate-800 rounded"></div>
          <div className="flex gap-2">
            <div className="w-14 sm:w-16 h-5 sm:h-6 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
            <div className="w-14 sm:w-16 h-5 sm:h-6 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
          </div>
        </div>

        {/* Technical Stats Section */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-2xl sm:rounded-3xl p-4 sm:p-8 space-y-4 sm:space-y-6">
          <div className="h-5 sm:h-6 bg-slate-200 dark:bg-slate-800 rounded w-1/4"></div>
          <div className="space-y-3 sm:space-y-4">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="flex items-center gap-2 sm:gap-4">
                <div className="w-14 sm:w-16 h-3 sm:h-4 bg-slate-200 dark:bg-slate-800 rounded"></div>
                <div className="w-6 sm:w-8 h-3 sm:h-4 bg-slate-200 dark:bg-slate-800 rounded"></div>
                <div className="flex-grow h-2.5 sm:h-3 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
              </div>
            ))}
          </div>
          <hr className="border-slate-100 dark:border-slate-800" />
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="h-14 sm:h-16 bg-slate-200 dark:bg-slate-800 rounded-xl sm:rounded-2xl"></div>
            <div className="h-14 sm:h-16 bg-slate-200 dark:bg-slate-800 rounded-xl sm:rounded-2xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
