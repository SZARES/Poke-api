import React from 'react';
import { IoChevronBackOutline, IoChevronForwardOutline } from 'react-icons/io5';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onNextPage: () => void;
  onPrevPage: () => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  onNextPage,
  onPrevPage,
}) => {
  // Generate list of page items with ellipsis
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const delta = 1; // Range of pages to show around current page

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= currentPage - delta && i <= currentPage + delta)
      ) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== '...') {
        pages.push('...');
      }
    }
    return pages;
  };

  if (totalPages <= 1) return null;

  return (
    <nav className="flex justify-center items-center gap-1.5 sm:gap-2 mt-8 sm:mt-10 md:mt-14 select-none w-full px-2">
      {/* Previous Button */}
      <button
        onClick={onPrevPage}
        disabled={currentPage === 1}
        className="flex-shrink-0 flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full border-2 sm:border-3 border-slate-900 dark:border-slate-800 text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-yellow-400 dark:hover:bg-yellow-500 shadow-md transition-all duration-150 disabled:opacity-40 disabled:pointer-events-none cursor-pointer hover:scale-110 active:scale-95"
        aria-label="Página anterior"
      >
        <IoChevronBackOutline className="w-4 h-4 sm:w-5 sm:h-5 stroke-[3]" />
      </button>

      {/* Page Numbers */}
      <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto scrollbar-hide py-1 px-1 max-w-[calc(100vw-120px)] sm:max-w-none">
        {getPageNumbers().map((page, index) => {
          if (page === '...') {
            return (
              <span
                key={`ellipsis-${index}`}
                className="w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 flex-shrink-0 flex items-center justify-center text-slate-400 text-sm sm:text-base font-bold"
              >
                &bull;&bull;&bull;
              </span>
            );
          }

          const pageNum = page as number;
          const isSelected = pageNum === currentPage;

          return (
            <button
              key={`page-${pageNum}`}
              onClick={() => onPageChange(pageNum)}
              className={`w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 flex-shrink-0 rounded-full flex items-center justify-center text-xs sm:text-sm font-display font-bold transition-all duration-150 cursor-pointer ${
                isSelected
                  ? 'bg-yellow-400 dark:bg-yellow-500 text-slate-900 border-2 sm:border-3 border-slate-900 dark:border-slate-800 shadow-md scale-110'
                  : 'bg-white dark:bg-slate-900 border-2 sm:border-3 border-sky-100 dark:border-slate-850 text-slate-700 dark:text-slate-400 hover:bg-sky-100 dark:hover:bg-slate-800 hover:border-slate-900 dark:hover:border-slate-700 hover:scale-110 active:scale-95'
              }`}
              aria-label={`Ir a la página ${pageNum}`}
              aria-current={isSelected ? 'page' : undefined}
            >
              {pageNum}
            </button>
          );
        })}
      </div>

      {/* Next Button */}
      <button
        onClick={onNextPage}
        disabled={currentPage === totalPages}
        className="flex-shrink-0 flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full border-2 sm:border-3 border-slate-900 dark:border-slate-800 text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-yellow-400 dark:hover:bg-yellow-500 shadow-md transition-all duration-150 disabled:opacity-40 disabled:pointer-events-none cursor-pointer hover:scale-110 active:scale-95"
        aria-label="Siguiente página"
      >
        <IoChevronForwardOutline className="w-4 h-4 sm:w-5 sm:h-5 stroke-[3]" />
      </button>
    </nav>
  );
};

export default Pagination;
