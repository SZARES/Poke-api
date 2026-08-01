import React, { useEffect, useState } from 'react';
import { IoSearchOutline, IoCloseCircleOutline } from 'react-icons/io5';
import { useLanguage } from '../context/LanguageContext';
import { usePokemon } from '../hooks/usePokemon';
import PokeCard from '../components/PokeCard';
import PokeCarousel from '../components/PokeCarousel';
import Pagination from '../components/Pagination';
import HeaderActions from '../components/HeaderActions';
import { CardSkeletonList, CarouselSkeleton } from '../components/Loading';

const SEARCH_DEBOUNCE_MS = 300;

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

  const [inputVal, setInputVal] = useState(searchQuery);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      performSearch(inputVal);
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timeoutId);
  }, [inputVal, performSearch]);

  useEffect(() => {
    setInputVal(searchQuery);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(inputVal);
  };

  const handleClear = () => {
    setInputVal('');
    clearSearch();
  };

  const searchDescription = isBuildingSearchIndex
    ? t.buildingSearchIndex
    : isSearching && searchResultCount > 0
      ? t.showingSearchResults(searchResultCount, inputVal.trim())
      : isSearching
        ? t.showingSearch
        : t.exploreCatalog(totalPages * 12);

  return (
    <div className="min-h-screen bg-bg-main text-text-title pb-12">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-sky-400 via-blue-400 to-blue-500 dark:from-slate-950 dark:to-slate-900 shadow-lg border-b-4 border-blue-500 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 group">
            {/* Pokéball Logo */}
            <div className="w-9 h-9 relative group-hover:rotate-180 transition-transform duration-500 cursor-pointer">
              <div className="absolute top-0 left-0 w-full h-[18px] bg-rose-500 rounded-t-full border-3 border-slate-900"></div>
              <div className="absolute bottom-0 left-0 w-full h-[18px] bg-white rounded-b-full border-3 border-slate-900"></div>
              <div className="absolute top-[16px] left-0 w-full h-1 bg-slate-900"></div>
              <div className="absolute top-[11px] left-[11px] w-3.5 h-3.5 bg-slate-900 rounded-full flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              </div>
            </div>
            <h1 className="text-2xl md:text-3xl tracking-wide select-none pokemon-title-stroke text-yellow-400">
              {t.appTitle}
            </h1>
          </div>

          <HeaderActions />
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-10">

        {/* Carousel / Hero Section (Hidden when searching) */}
        {!isSearching && (
          <section className="space-y-4">
            {loadingFeatured ? (
              <CarouselSkeleton />
            ) : (
              <PokeCarousel pokemonList={featuredPokemon} currentPage={currentPage} />
            )}
          </section>
        )}

        {/* Search and Grid Section */}
        <section className="space-y-8 bg-white/40 dark:bg-slate-950/20 backdrop-blur-md rounded-3xl p-6 md:p-8 border-3 border-sky-200/50 dark:border-slate-900/60 shadow-inner">
          {/* Section Header + Search Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b-2 border-dashed border-sky-200/60 dark:border-slate-800/80 pb-6">
            <div className="space-y-1.5">
              <h2 className="text-3xl font-display text-slate-800 dark:text-slate-100 tracking-wide">
                {isSearching ? t.searchResult : t.allPokemon}
              </h2>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                {searchDescription}
              </p>
            </div>

            {/* Search Input Form */}
            <form onSubmit={handleSearchSubmit} className="relative w-full md:w-96">
              <input
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder={t.searchPlaceholder}
                autoComplete="off"
                className="w-full pl-11 pr-10 py-3 rounded-full border-3 border-blue-400 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm font-bold focus:outline-none focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/20 transition-all duration-200 shadow-md placeholder-slate-400"
              />
              <IoSearchOutline className="absolute left-4 top-4 text-blue-500 dark:text-slate-400 w-5 h-5" />
              {inputVal && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="absolute right-4 top-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                  aria-label={t.clearSearch}
                >
                  <IoCloseCircleOutline className="w-6 h-6" />
                </button>
              )}
            </form>
          </div>

          {/* Cards Grid */}
          {error ? (
            <div className="flex flex-col items-center justify-center py-16 text-center border-3 border-dashed border-sky-300 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900/20 p-8 space-y-4 shadow-sm">
              <p className="text-slate-600 dark:text-slate-300 font-bold text-lg">{error}</p>
              {isSearching ? (
                <button
                  onClick={handleClear}
                  className="px-6 py-3 btn-pokemon-secondary cursor-pointer"
                >
                  {t.backToList}
                </button>
              ) : (
                <button
                  onClick={refreshPage}
                  className="px-6 py-3 btn-pokemon-primary cursor-pointer"
                >
                  {t.retry}
                </button>
              )}
            </div>
          ) : loading ? (
            <CardSkeletonList count={isSearching ? Math.min(searchResultCount || 12, 12) : 12} />
          ) : pokemonList.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <p className="text-slate-500 dark:text-slate-400 font-bold">{t.noResults}</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                {pokemonList.map((poke) => (
                  <PokeCard key={poke.id} pokemon={poke} currentPage={currentPage} />
                ))}
              </div>

              {/* Pagination controls (Only show if not searching) */}
              {!isSearching && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={goToPage}
                  onNextPage={nextPage}
                  onPrevPage={prevPage}
                />
              )}
            </>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t-4 border-blue-400 dark:border-slate-800 bg-bg-surface/50 py-8 text-center text-xs text-text-muted">
        <p className="font-bold">{t.footer(new Date().getFullYear())}</p>
      </footer>
    </div>
  );
};

export default Home;
