import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { usePokemon } from '../hooks/usePokemon';
import HomeHeader from '../components/HomeHeader';
import PokeCarousel from '../components/PokeCarousel';
import SearchBar from '../components/SearchBar';
import PokemonGrid from '../components/PokemonGrid';
import Footer from '../components/Footer';
import { CarouselSkeleton } from '../components/Loading';

export const Home: React.FC = () => {
  const { t } = useLanguage();
  const {
    pokemonList,
    featuredPokemon,
    loading,
    loadingFeatured,
    isBuildingSearchIndex,
    error,
    currentPage,
    totalPages,
    searchQuery,
    searchResultCount,
    nextPage,
    prevPage,
    goToPage,
    performSearch,
    clearSearch,
    isSearching,
    refreshPage,
  } = usePokemon(12);

  const searchDescription = isBuildingSearchIndex
    ? t.buildingSearchIndex
    : isSearching && searchResultCount > 0
      ? t.showingSearchResults(searchResultCount, searchQuery.trim())
      : isSearching
        ? t.showingSearch
        : t.exploreCatalog(totalPages * 12);

  return (
    <div className="min-h-screen bg-bg-main text-text-title">
      <HomeHeader />

      <main className="max-w-7xl mx-auto px-3 sm:px-4 py-6 sm:py-8 space-y-8 sm:space-y-10 overflow-x-hidden">
        {/* Carousel / Hero Section (Hidden when searching) */}
        {!isSearching && (
          <section className="space-y-3 sm:space-y-4">
            {loadingFeatured ? (
              <CarouselSkeleton />
            ) : (
              <PokeCarousel pokemonList={featuredPokemon} currentPage={currentPage} searchQuery={searchQuery} />
            )}
          </section>
        )}

        {/* Search and Grid Section */}
        <section className="space-y-6 sm:space-y-8 bg-white/40 dark:bg-slate-950/20 backdrop-blur-md rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 border-2 sm:border-3 border-sky-200/50 dark:border-slate-900/60 shadow-inner">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 border-b-2 border-dashed border-sky-200/60 dark:border-slate-800/80 pb-4 sm:pb-6">
            <div className="space-y-1 sm:space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-display text-slate-800 dark:text-slate-100 tracking-wide">
                {isSearching ? t.searchResult : t.allPokemon}
              </h2>
              <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
                {searchDescription}
              </p>
            </div>

            <SearchBar
              searchQuery={searchQuery}
              onSearch={performSearch}
              onClear={clearSearch}
              placeholder={t.searchPlaceholder}
              clearLabel={t.clearSearch}
            />
          </div>

          <PokemonGrid
            pokemonList={pokemonList}
            loading={loading}
            error={error}
            isSearching={isSearching}
            searchResultCount={searchResultCount}
            currentPage={currentPage}
            totalPages={totalPages}
            searchQuery={searchQuery}
            onPageChange={goToPage}
            onNextPage={nextPage}
            onPrevPage={prevPage}
            onClearSearch={clearSearch}
            onRefresh={refreshPage}
            noResultsText={t.noResults}
            backToListText={t.backToList}
            retryText={t.retry}
          />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
