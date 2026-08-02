import { useMemo } from 'react';
import { useQueries } from '@tanstack/react-query';
import { getPokemonDetails, getPokemonSpecies } from '../service/pokeService';
import type { PokemonSummary } from '../types/pokemon';
import { getLocalizedPokemonName } from '../utils/localization';
import type { AppLanguage } from '../i18n/languages';

const FEATURED_NAMES = [
  'pikachu', 'mewtwo', 'charizard', 'lugia',
  'rayquaza', 'lucario', 'gengar', 'sylveon',
];

export function useFeaturedPokemon(language: AppLanguage) {
  const featuredDetailQueries = useQueries({
    queries: FEATURED_NAMES.map((name) => ({
      queryKey: ['pokemon-detail', name],
      queryFn: () => getPokemonDetails(name),
    })),
  });

  const featuredSpeciesQueries = useQueries({
    queries: FEATURED_NAMES.map((name) => ({
      queryKey: ['pokemon-species', name],
      queryFn: () => getPokemonSpecies(name),
    })),
  });

  const loadingFeatured =
    featuredDetailQueries.some((q) => q.isLoading) ||
    featuredSpeciesQueries.some((q) => q.isLoading);

  const featuredPokemon: PokemonSummary[] = useMemo(() => {
    return FEATURED_NAMES.map((name, index) => {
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
  }, [featuredDetailQueries, featuredSpeciesQueries, language]);

  return {
    featuredPokemon,
    loadingFeatured,
  };
}
