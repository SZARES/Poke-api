import React, { useEffect, useRef } from 'react';
import { IoSearchOutline, IoCloseCircleOutline } from 'react-icons/io5';

interface SearchBarProps {
  searchQuery: string;
  onSearch: (query: string) => void;
  onClear: () => void;
  placeholder: string;
  clearLabel: string;
}

const SEARCH_DEBOUNCE_MS = 300;

export const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  onSearch,
  onClear,
  placeholder,
  clearLabel,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const searchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (inputRef.current && inputRef.current.value !== searchQuery) {
      inputRef.current.value = searchQuery;
    }
  }, [searchQuery]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    searchTimeoutRef.current = setTimeout(() => {
      onSearch(val);
    }, SEARCH_DEBOUNCE_MS);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    onSearch(inputRef.current?.value ?? '');
  };

  const handleClear = () => {
    if (inputRef.current) {
      inputRef.current.value = '';
    }
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    onClear();
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full md:w-96">
      <input
        ref={inputRef}
        defaultValue={searchQuery}
        onChange={handleChange}
        placeholder={placeholder}
        autoComplete="off"
        className="w-full pl-10 sm:pl-11 pr-10 py-2.5 sm:py-3 rounded-full border-2 sm:border-3 border-blue-400 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm font-bold focus:outline-none focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/20 transition-all duration-200 shadow-md placeholder-slate-400"
      />
      <IoSearchOutline className="absolute left-3 sm:left-4 top-3 sm:top-4 text-blue-500 dark:text-slate-400 w-5 h-5" />
      {searchQuery && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3 sm:right-4 top-2.5 sm:top-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
          aria-label={clearLabel}
        >
          <IoCloseCircleOutline className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      )}
    </form>
  );
};

export default SearchBar;
