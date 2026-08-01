import { useMemo } from 'react';
import { useQuery, useQueries } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import {
  getPokemonSpeciesList,
  getPokemonDetails,
  getPokemonSpecies,
  buildPokemonSearchIndex,
} from '../service/pokeService';
import type { PokemonCardData } from '../types/pokemon';
import { getLocalizedPokemonName } from '../utils/localization';
import {
  filterSearchIndex,
  matchesPokemonSearch,
  MIN_SEARCH_LENGTH,
  normalizeSearchQuery,
} from '../utils/search';

export const usePokemon = (limit = 20) => {
  const { language, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = parseInt(searchParams.get('page') || '1', 10);
  const searchQuery = searchParams.get('q') ?? '';
  const cleanSearchQuery = normalizeSearchQuery(searchQuery);
  const isSearchActive = cleanSearchQuery.length >= MIN_SEARCH_LENGTH;

  // 1. Fetch main pokemon list page
  const {
    data: speciesListResponse,
    isLoading: loadingList,
    error: listError,
    refetch: refetchList,
  } = useQuery({
    queryKey: ['pokemon-species-list', currentPage, limit],
    queryFn: () => getPokemonSpeciesList(limit, (currentPage - 1) * limit),
  });

  const totalCount = speciesListResponse?.count || 0;
  const speciesResults = speciesListResponse?.results || [];

  // 2. Fetch details for each pokemon in the list
  const detailQueries = useQueries({
    queries: speciesResults.map((item) => ({
      queryKey: ['pokemon-detail', item.name.toLowerCase()],
      queryFn: () => getPokemonDetails(item.name.toLowerCase()),
    })),
  });

  // 3. Fetch species for each pokemon in the list
  const speciesQueries = useQueries({
    queries: speciesResults.map((item) => ({
      queryKey: ['pokemon-species', item.name.toLowerCase()],
      queryFn: () => getPokemonSpecies(item.name.toLowerCase()),
    })),
  });

  const loadingDetails =
    detailQueries.some((q) => q.isLoading) || speciesQueries.some((q) => q.isLoading);

  const pokemonList: PokemonCardData[] = speciesResults.map((item, index) => {
    const detail = detailQueries[index]?.data;
    const species = speciesQueries[index]?.data;

    if (detail && species) {
      return {
        id: detail.id,
        name: detail.name,
        displayName: getLocalizedPokemonName(species, language),
        imageUrl:
          detail.sprites.other?.['official-artwork']?.front_default ||
          detail.sprites.front_default ||
          '',
        types: detail.types.map((type) => type.type.name),
        color: species.color.name,
      };
    }

    const fallbackId = parseInt(item.url.split('/').filter(Boolean).pop() || '0', 10);
    return {
      id: fallbackId,
      name: item.name,
      displayName: item.name,
      imageUrl: '',
      types: [],
      color: 'gray',
    };
  });

  // 4. Fetch featured Pokemon list
  const featuredNames = ['pikachu', 'mewtwo', 'charizard', 'lugia', 'rayquaza', 'lucario', 'gengar', 'sylveon'];

  const featuredDetailQueries = useQueries({
    queries: featuredNames.map((name) => ({
      queryKey: ['pokemon-detail', name],
      queryFn: () => getPokemonDetails(name),
    })),
  });

  const featuredSpeciesQueries = useQueries({
    queries: featuredNames.map((name) => ({
      queryKey: ['pokemon-species', name],
      queryFn: () => getPokemonSpecies(name),
    })),
  });

  const loadingFeatured =
    featuredDetailQueries.some((q) => q.isLoading) ||
    featuredSpeciesQueries.some((q) => q.isLoading);

  const featuredPokemon: PokemonCardData[] = featuredNames.map((name, index) => {
    const detail = featuredDetailQueries[index]?.data;
    const species = featuredSpeciesQueries[index]?.data;

    if (detail && species) {
      return {
        id: detail.id,
        name: detail.name,
        displayName: getLocalizedPokemonName(species, language),
        imageUrl:
          detail.sprites.other?.['official-artwork']?.front_default ||
          detail.sprites.front_default ||
          '',
        types: detail.types.map((type) => type.type.name),
        color: species.color.name,
      };
    }
    return {
      id: 0,
      name,
      displayName: name,
      imageUrl: '',
      types: [],
      color: 'gray',
    };
  });

  // 5. Search index (cached globally for instant prefix search)
  const {
    data: searchIndex,
    isLoading: loadingSearchIndex,
    isFetching: fetchingSearchIndex,
  } = useQuery({
    queryKey: ['pokemon-search-index'],
    queryFn: buildPokemonSearchIndex,
    enabled: isSearchActive,
    staleTime: Infinity,
    gcTime: Infinity,
  });

  const matchedSearchEntries = useMemo(() => {
    if (!isSearchActive || !searchIndex) return [];
    return filterSearchIndex(searchIndex, cleanSearchQuery, language);
  }, [cleanSearchQuery, isSearchActive, language, searchIndex]);

  const instantPageMatches = useMemo(() => {
    if (!isSearchActive || searchIndex) return [];
    return pokemonList.filter((pokemon) =>
      matchesPokemonSearch(
        {
          id: pokemon.id,
          name: pokemon.name.toLowerCase(),
          localizedNames: { [language]: pokemon.displayName },
        },
        cleanSearchQuery,
        language
      )
    );
  }, [cleanSearchQuery, isSearchActive, language, pokemonList, searchIndex]);

  const searchDetailQueries = useQueries({
    queries: matchedSearchEntries.map((entry) => ({
      queryKey: ['pokemon-detail', entry.name],
      queryFn: () => getPokemonDetails(entry.name),
      enabled: isSearchActive && matchedSearchEntries.length > 0,
    })),
  });

  const searchSpeciesQueries = useQueries({
    queries: matchedSearchEntries.map((entry) => ({
      queryKey: ['pokemon-species', entry.name],
      queryFn: () => getPokemonSpecies(entry.name),
      enabled: isSearchActive && matchedSearchEntries.length > 0,
    })),
  });

  const isBuildingSearchIndex = isSearchActive && (loadingSearchIndex || fetchingSearchIndex);

  const loadingSearchDetails =
    isSearchActive &&
    !!searchIndex &&
    matchedSearchEntries.length > 0 &&
    (searchDetailQueries.some((q) => q.isLoading) || searchSpeciesQueries.some((q) => q.isLoading));

  const showSearchSkeleton =
    isSearchActive &&
    ((isBuildingSearchIndex && instantPageMatches.length === 0) || loadingSearchDetails);

  const searchResult: PokemonCardData[] | null = useMemo(() => {
    if (!isSearchActive) return null;

    if (searchIndex) {
      if (matchedSearchEntries.length === 0) return [];

      return matchedSearchEntries
        .map((_, index) => {
          const detail = searchDetailQueries[index]?.data;
          const species = searchSpeciesQueries[index]?.data;
          if (!detail || !species) return null;

          return {
            id: detail.id,
            name: detail.name,
            displayName: getLocalizedPokemonName(species, language),
            imageUrl:
              detail.sprites.other?.['official-artwork']?.front_default ||
              detail.sprites.front_default ||
              '',
            types: detail.types.map((type) => type.type.name),
            color: species.color.name,
          };
        })
        .filter((item): item is PokemonCardData => item !== null);
    }

    return instantPageMatches;
  }, [
    isSearchActive,
    searchIndex,
    matchedSearchEntries,
    searchDetailQueries,
    searchSpeciesQueries,
    language,
    instantPageMatches,
  ]);

  const searchResultCount = searchResult?.length ?? 0;

  const error = listError
    ? t.loadError
    : isSearchActive && searchResult !== null && searchResultCount === 0 && !isBuildingSearchIndex && !loadingSearchDetails
    ? t.searchNotFound(searchQuery)
    : null;

  const goToPage = (page: number) => {
    const maxPage = totalCount > 0 ? Math.ceil(totalCount / limit) : page;
    if (page >= 1 && page <= maxPage) {
      setSearchParams((prev) => {
        prev.set('page', String(page));
        return prev;
      });
    }
  };

  const nextPage = () => {
    const maxPage = Math.ceil(totalCount / limit);
    if (currentPage < maxPage) {
      goToPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  const totalPages = Math.ceil(totalCount / limit);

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
    performSearch: (query: string) => {
      setSearchParams((prev) => {
        const trimmed = query.trim();
        if (trimmed) {
          prev.set('q', trimmed);
        } else {
          prev.delete('q');
        }
        return prev;
      });
    },
    isSearching: isSearchActive,
    clearSearch: () => {
      setSearchParams((prev) => {
        prev.delete('q');
        return prev;
      });
    },
    refreshPage: () => refetchList(),
  };
};

export default usePokemon;
