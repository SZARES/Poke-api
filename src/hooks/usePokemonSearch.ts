import { useMemo } from 'react';
import { useQuery, useQueries } from '@tanstack/react-query';
import { getPokemonDetails, getPokemonSpecies } from '../service/pokeService';
import { buildPokemonSearchIndex } from '../service/searchService';
import type { PokemonSummary } from '../types/pokemon';
import { getLocalizedPokemonName } from '../utils/localization';
import {
  filterSearchIndex,
  matchesPokemonSearch,
  MIN_SEARCH_LENGTH,
  normalizeSearchQuery,
} from '../utils/search';
import type { AppLanguage } from '../i18n/languages';

export function usePokemonSearch(
  searchQuery: string,
  pokemonList: PokemonSummary[],
  language: AppLanguage
) {
  const cleanSearchQuery = useMemo(() => normalizeSearchQuery(searchQuery), [searchQuery]);
  const isSearchActive = cleanSearchQuery.length >= MIN_SEARCH_LENGTH;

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

  const searchDetailQueries = useQueries({ // da los detalles de los pokemon que coinciden con la busqueda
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

  const searchResult: PokemonSummary[] | null = useMemo(() => {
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
        .filter((item): item is PokemonSummary => item !== null);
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

  return {
    searchResult,
    searchResultCount: searchResult?.length ?? 0,
    isSearchActive,
    isBuildingSearchIndex,
    loadingSearchDetails,
    showSearchSkeleton,
    cleanSearchQuery,
  };
}
