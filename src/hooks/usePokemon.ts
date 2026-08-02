import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from './useLanguage';
import { usePokemonList } from './usePokemonList';
import { useFeaturedPokemon } from './useFeaturedPokemon';
import { usePokemonSearch } from './usePokemonSearch';

export const usePokemon = (limit = 20) => {
  const { language, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = parseInt(searchParams.get('page') || '1', 10);
  const searchQuery = searchParams.get('q') ?? '';

  const {
    pokemonList,
    totalCount,
    loadingList,
    loadingDetails,
    listError,
    refetchList,
  } = usePokemonList(currentPage, limit, language);

  const { featuredPokemon, loadingFeatured } = useFeaturedPokemon(language);

  const {
    searchResult,
    searchResultCount,
    isSearchActive,
    isBuildingSearchIndex,
    loadingSearchDetails,
    showSearchSkeleton,
  } = usePokemonSearch(searchQuery, pokemonList, language);

  const error = listError
    ? t.loadError
    : isSearchActive && searchResult !== null && searchResultCount === 0 && !isBuildingSearchIndex && !loadingSearchDetails
    ? t.searchNotFound(searchQuery)
    : null;

  const totalPages = totalCount > 0 ? Math.ceil(totalCount / limit) : 1;

  const goToPage = useCallback(
    (page: number) => {
      const maxPage = totalCount > 0 ? Math.ceil(totalCount / limit) : page;
      if (page >= 1 && page <= maxPage) {
        setSearchParams((prev) => {
          const next = new URLSearchParams(prev);
          next.set('page', String(page));
          return next;
        });
      }
    },
    [totalCount, limit, setSearchParams]
  );

  const nextPage = useCallback(() => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  }, [currentPage, totalPages, goToPage]);

  const prevPage = useCallback(() => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  }, [currentPage, goToPage]);

  const performSearch = useCallback(
    (query: string) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        const trimmed = query.trim();
        if (trimmed) {
          next.set('q', trimmed);
        } else {
          next.delete('q');
        }
        return next;
      });
    },
    [setSearchParams]
  );

  const clearSearch = useCallback(() => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete('q');
      return next;
    });
  }, [setSearchParams]);

  const refreshPage = useCallback(() => {
    refetchList();
  }, [refetchList]);

  return {
    pokemonList: searchResult !== null ? searchResult : pokemonList,
    featuredPokemon,
    loading: loadingList || loadingDetails || showSearchSkeleton,
    loadingFeatured,
    isBuildingSearchIndex,
    error,
    currentPage,
    totalPages,
    totalCount,
    searchQuery,
    searchResultCount,
    nextPage,
    prevPage,
    goToPage,
    performSearch,
    isSearching: isSearchActive,
    clearSearch,
    refreshPage,
  };
};

export default usePokemon;
