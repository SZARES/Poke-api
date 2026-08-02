import { useMemo } from 'react';
import { useQuery, useQueries } from '@tanstack/react-query';
import { keepPreviousData } from '@tanstack/react-query';
import { getPokemonSpeciesList, getPokemonDetails, getPokemonSpecies } from '../service/pokeService';
import type { PokemonSummary } from '../types/pokemon';
import { getLocalizedPokemonName } from '../utils/localization';
import type { AppLanguage } from '../i18n/languages';

export function usePokemonList(currentPage: number, limit: number, language: AppLanguage) {
  const {
    data: speciesListResponse,
    isLoading: loadingList,
    error: listError,
    refetch: refetchList,
  } = useQuery({
    queryKey: ['pokemon-species-list', currentPage, limit],
    queryFn: () => getPokemonSpeciesList(limit, (currentPage - 1) * limit),
    placeholderData: keepPreviousData,
  });

  const totalCount = speciesListResponse?.count || 0;
  const speciesResults = useMemo(
    () => speciesListResponse?.results || [],
    [speciesListResponse]
  );

  const detailQueries = useQueries({
    queries: speciesResults.map((item) => ({
      queryKey: ['pokemon-detail', item.name.toLowerCase()],
      queryFn: () => getPokemonDetails(item.name.toLowerCase()),
    })),
  });

  const speciesQueries = useQueries({
    queries: speciesResults.map((item) => ({
      queryKey: ['pokemon-species', item.name.toLowerCase()],
      queryFn: () => getPokemonSpecies(item.name.toLowerCase()),
    })),
  });

  const loadingDetails =
    detailQueries.some((q) => q.isLoading) || speciesQueries.some((q) => q.isLoading);

  const pokemonList: PokemonSummary[] = useMemo(() => {
    return speciesResults.map((item, index) => {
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
  }, [speciesResults, detailQueries, speciesQueries, language]);

  return {
    pokemonList,
    totalCount,
    loadingList,
    loadingDetails,
    listError,
    refetchList,
  };
}
