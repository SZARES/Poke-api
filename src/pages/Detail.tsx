import React from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { useQuery, useQueries } from '@tanstack/react-query';
import { IoArrowBackOutline } from 'react-icons/io5';
import { useLanguage } from '../context/LanguageContext';
import { getPokemonDetails, getPokemonSpecies, getEvolutionChain } from '../service/pokeService';
import type { EvolutionNode } from '../types/pokemon';
import PokeDetail from '../components/PokeDetail';
import HeaderActions from '../components/HeaderActions';
import Footer from '../components/Footer';
import { DetailSkeleton } from '../components/Loading';
import { getSpeciesColorStyles } from '../utils/helpers';
import { getLocalizedPokemonName } from '../utils/localization';
import { buildHomePath, getHomeNavigationState } from '../utils/navigation';

interface EvolutionStage {
  id: number;
  name: string;
  displayName: string;
  imageUrl: string;
}

export const Detail: React.FC = () => {
  const { t, language } = useLanguage();
  const { name } = useParams<{ name: string }>();
  const cleanName = name?.toLowerCase() || '';
  const location = useLocation();
  const { fromPage = 1, searchQuery = '' } = getHomeNavigationState(location.state);
  const homePath = buildHomePath(fromPage, searchQuery);

  // 1. Fetch details of the current pokemon
  const {
    data: pokemon,
    isLoading: loadingPokemon,
    error: errorPokemon,
  } = useQuery({
    queryKey: ['pokemon-detail', cleanName],
    queryFn: () => getPokemonDetails(cleanName),
    enabled: !!cleanName,
  });

  // 2. Fetch species details of the current pokemon
  const {
    data: species,
    isLoading: loadingSpecies,
    error: errorSpecies,
  } = useQuery({
    queryKey: ['pokemon-species', cleanName],
    queryFn: () => getPokemonSpecies(cleanName),
    enabled: !!cleanName,
  });

  // 3. Fetch evolution chain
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

  // Helper recursive function to parse unique names in evolution path
  const getEvoNames = (node: EvolutionNode, list: string[] = []): string[] => {
    if (node?.species?.name) {
      list.push(node.species.name);
    }
    if (node?.evolves_to && node.evolves_to.length > 0) {
      node.evolves_to.forEach((child) => getEvoNames(child, list));
    }
    return list;
  };

  const evoNames = evolutionChain
    ? Array.from(new Set(getEvoNames(evolutionChain.chain)))
    : [];

  // 4. Resolve details/images for all evolutions in parallel using same cache key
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

  // Consolidated loading and error states
  const loading =
    loadingPokemon ||
    loadingSpecies ||
    (!!evolutionChainUrl && loadingEvoChain) ||
    loadingEvoDetails;

  const error =
    errorPokemon || errorSpecies || errorEvoChain || evoDetailQueries.some((q) => q.error)
      ? t.loadDetailError
      : null;

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-main overflow-x-hidden">
        <header className="sticky top-0 z-50 bg-gradient-to-r from-sky-400 via-blue-400 to-blue-500 dark:from-slate-950 dark:to-slate-900 shadow-lg border-b-4 border-blue-500 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 h-16 flex items-center justify-between">
            <Link to={homePath} className="flex items-center gap-2 text-white hover:text-yellow-300 transition-colors duration-300 group font-bold">
              <IoArrowBackOutline className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform duration-200" />
              <span className="text-sm">{t.back}</span>
            </Link>
            <HeaderActions />
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-3 sm:px-4 py-6 sm:py-8 overflow-x-hidden">
          <DetailSkeleton />
        </main>
      </div>
    );
  }

  if (error || !pokemon || !species) {
    return (
      <div className="min-h-screen bg-bg-main text-text-title flex flex-col justify-center items-center p-6 sm:p-8 space-y-6 overflow-x-hidden">
        <div className="text-center space-y-2 max-w-md bg-white dark:bg-slate-900 border-2 sm:border-4 border-rose-300 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-md">
          <h2 className="text-xl sm:text-2xl font-display text-rose-500">Error de Carga</h2>
          <p className="text-slate-600 dark:text-slate-400 font-bold mt-2 text-sm sm:text-base">{error || t.pokemonNotFound}</p>
        </div>
        <Link
          to={homePath}
          className="px-4 sm:px-6 py-2.5 sm:py-3 btn-pokemon-primary cursor-pointer text-sm"
        >
          {t.backToPokedex}
        </Link>
      </div>
    );
  }

  const colorStyle = getSpeciesColorStyles(species.color.name);

  return (
    <div className="min-h-screen bg-bg-main text-text-title overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-sky-400 via-blue-400 to-blue-500 dark:from-slate-950 dark:to-slate-900 shadow-lg border-b-4 border-blue-500 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 h-16 flex items-center justify-between">
          <Link
            to={homePath}
            className="flex items-center gap-2 text-white hover:text-yellow-300 transition-colors duration-300 group font-bold"
          >
            <IoArrowBackOutline className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform duration-200" />
            <span className="text-sm">{t.backToPokedex}</span>
          </Link>

          <HeaderActions />
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-3 sm:px-4 py-6 sm:py-8 overflow-x-hidden">
        <PokeDetail
          pokemon={pokemon}
          species={species}
          evolutions={evolutions}
          colorStyle={colorStyle}
          fromPage={fromPage}
          searchQuery={searchQuery}
        />
      </main>

      <Footer />
    </div>
  );
};

export default Detail;
