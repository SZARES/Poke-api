import { useQuery, useQueries } from '@tanstack/react-query';
import { getPokemonDetails, getPokemonSpecies, getEvolutionChain } from '../service/pokeService';
import type { EvolutionNode, EvolutionStage } from '../types/pokemon';
import { getLocalizedPokemonName } from '../utils/localization';
import type { AppLanguage } from '../i18n/languages';

const getEvoNames = (node: EvolutionNode, list: string[] = []): string[] => {
  if (node?.species?.name) {
    list.push(node.species.name);
  }
  if (node?.evolves_to && node.evolves_to.length > 0) {
    node.evolves_to.forEach((child) => getEvoNames(child, list));
  }
  return list;
};

export function usePokemonDetail(cleanName: string, language: AppLanguage) {
  const {
    data: pokemon,
    isLoading: loadingPokemon,
    error: errorPokemon,
  } = useQuery({
    queryKey: ['pokemon-detail', cleanName],
    queryFn: () => getPokemonDetails(cleanName),
    enabled: !!cleanName,
  });

  const {
    data: species,
    isLoading: loadingSpecies,
    error: errorSpecies,
  } = useQuery({
    queryKey: ['pokemon-species', cleanName],
    queryFn: () => getPokemonSpecies(cleanName),
    enabled: !!cleanName,
  });

  const evolutionChainUrl = species?.evolution_chain?.url || '';

  const {
    data: evolutionChain,
    isLoading: loadingEvoChain,
    error: errorEvoChain,
  } = useQuery({
    queryKey: ['evolution-chain', evolutionChainUrl],
    queryFn: () => getEvolutionChain(evolutionChainUrl),
    enabled: !!evolutionChainUrl,
  });

  const evoNames = evolutionChain
    ? Array.from(new Set(getEvoNames(evolutionChain.chain)))
    : [];

  const evoDetailQueries = useQueries({
    queries: evoNames.map((evoName) => ({
      queryKey: ['pokemon-detail', evoName.toLowerCase()],
      queryFn: () => getPokemonDetails(evoName.toLowerCase()),
      enabled: !!evolutionChain,
    })),
  });

  const evoSpeciesQueries = useQueries({
    queries: evoNames.map((evoName) => ({
      queryKey: ['pokemon-species', evoName.toLowerCase()],
      queryFn: () => getPokemonSpecies(evoName.toLowerCase()),
      enabled: !!evolutionChain,
    })),
  });

  const loadingEvoDetails =
    evoDetailQueries.some((q) => q.isLoading) || evoSpeciesQueries.some((q) => q.isLoading);

  const evolutions: EvolutionStage[] = evoNames
    .map((_, index) => {
      const details = evoDetailQueries[index]?.data;
      const evoSpecies = evoSpeciesQueries[index]?.data;
      if (details) {
        return {
          id: details.id,
          name: details.name,
          displayName: evoSpecies
            ? getLocalizedPokemonName(evoSpecies, language)
            : details.name,
          imageUrl:
            details.sprites.other?.['official-artwork']?.front_default ||
            details.sprites.front_default ||
            '',
        };
      }
      return null;
    })
    .filter((s): s is EvolutionStage => s !== null && s.id > 0)
    .sort((a, b) => a.id - b.id);

  const loading =
    loadingPokemon ||
    loadingSpecies ||
    (!!evolutionChainUrl && loadingEvoChain) ||
    loadingEvoDetails;

  const hasError =
    !!errorPokemon ||
    !!errorSpecies ||
    !!errorEvoChain ||
    evoDetailQueries.some((q) => q.error);

  return {
    pokemon,
    species,
    evolutions,
    loading,
    hasError,
  };
}
