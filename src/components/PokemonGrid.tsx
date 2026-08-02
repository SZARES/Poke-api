import React from 'react';
import PokeCard from './PokeCard';
import Pagination from './Pagination';
import { CardSkeletonList } from './Loading';

interface PokemonGridProps {
  pokemonList: Array<{
    id: number;
    name: string;
    displayName: string;
    imageUrl: string;
    types: string[];
    color: string;
  }>;
  loading: boolean;
  error: string | null;
  isSearching: boolean;
  searchResultCount: number;
  currentPage: number;
  totalPages: number;
  searchQuery: string;
  onPageChange: (page: number) => void;
  onNextPage: () => void;
  onPrevPage: () => void;
  onClearSearch: () => void;
  onRefresh: () => void;
  noResultsText: string;
  backToListText: string;
  retryText: string;
}

export const PokemonGrid: React.FC<PokemonGridProps> = ({
  pokemonList,
  loading,
  error,
  isSearching,
  searchResultCount,
  currentPage,
  totalPages,
  searchQuery,
  onPageChange,
  onNextPage,
  onPrevPage,
  onClearSearch,
  onRefresh,
  noResultsText,
  backToListText,
  retryText,
}) => {
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-12 sm:py-16 text-center border-2 sm:border-3 border-dashed border-sky-300 dark:border-slate-800 rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900/20 p-6 sm:p-8 space-y-4 shadow-sm">
        <p className="text-slate-600 dark:text-slate-300 font-bold text-base sm:text-lg">{error}</p>
        {isSearching ? (
          <button
            onClick={onClearSearch}
            className="px-4 sm:px-6 py-2.5 sm:py-3 btn-pokemon-secondary cursor-pointer text-sm"
          >
            {backToListText}
          </button>
        ) : (
          <button
            onClick={onRefresh}
            className="px-4 sm:px-6 py-2.5 sm:py-3 btn-pokemon-primary cursor-pointer text-sm"
          >
            {retryText}
          </button>
        )}
      </div>
    );
  }

  if (loading) {
    return (
      <CardSkeletonList
        count={isSearching ? Math.min(searchResultCount || 12, 12) : 12}
      />
    );
  }

  if (pokemonList.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 sm:py-16 text-center">
        <p className="text-slate-500 dark:text-slate-400 font-bold text-sm sm:text-base">
          {noResultsText}
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-6">
        {pokemonList.map((poke) => (
          <PokeCard key={poke.id} pokemon={poke} currentPage={currentPage} searchQuery={searchQuery} />
        ))}
      </div>

      {!isSearching && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
          onNextPage={onNextPage}
          onPrevPage={onPrevPage}
        />
      )}
    </>
  );
};

export default PokemonGrid;
