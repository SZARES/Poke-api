import type { PokemonSpeciesListResponse, PokemonSearchIndexEntry } from '../types/pokemon';
import { getPokemonSpeciesList, getPokemonSpecies } from './pokeService';

export const getAllPokemonSpeciesList = async (): Promise<PokemonSpeciesListResponse['results']> => {
  const pageSize = 100;
  let offset = 0;
  let hasMore = true;
  const allResults: PokemonSpeciesListResponse['results'] = [];

  while (hasMore) {
    const page = await getPokemonSpeciesList(pageSize, offset);
    allResults.push(...page.results);
    hasMore = page.next !== null;
    offset += pageSize;
  }

  return allResults;
};

const SEARCH_INDEX_CHUNK_SIZE = 50;
const SUPPORTED_LANGUAGES = ['en', 'es', 'ja'] as const;

/**
 * Builds an in-memory search index for instant prefix search across all Pokemon.
 *
 * PERFORMANCE WARNING: This function triggers ~1000+ sequential HTTP requests:
 * - ~10 paginated requests to fetch all species (~1000+ entries)
 * - ~1000 individual requests to fetch localized names for each species
 * - Chunked in batches of 50 with Promise.all to parallelize within each batch
 *
 * This runs on the FIRST search interaction and caches the result via React Query.
 * Consider replacing with a pre-built static JSON or server-side search if latency
 * becomes unacceptable.
 */
export const buildPokemonSearchIndex = async (): Promise<PokemonSearchIndexEntry[]> => {
  const speciesList = await getAllPokemonSpeciesList();
  const index: PokemonSearchIndexEntry[] = [];

  for (let i = 0; i < speciesList.length; i += SEARCH_INDEX_CHUNK_SIZE) {
    const chunk = speciesList.slice(i, i + SEARCH_INDEX_CHUNK_SIZE);
    const speciesDetails = await Promise.all(
      chunk.map((item) => getPokemonSpecies(item.name))
    );

    index.push(
      ...speciesDetails.map((species) => ({
        id: species.id,
        name: species.name.toLowerCase(),
        localizedNames: SUPPORTED_LANGUAGES.reduce<Partial<Record<'en' | 'es' | 'ja', string>>>(
          (names, lang) => {
            const localized = species.names.find((entry) => entry.language.name === lang);
            if (localized) names[lang] = localized.name;
            return names;
          },
          {}
        ),
      }))
    );
  }

  return index.sort((a, b) => a.id - b.id);
};
