import pokeApi from '../api/pokeApi';
import type {
  PokemonSpeciesListResponse,
  PokemonSpeciesDetail,
  PokemonDetail,
  EvolutionChainResponse,
  PokemonSearchIndexEntry,
} from '../types/pokemon';

export const getPokemonSpeciesList = async (
  limit = 20,
  offset = 0
): Promise<PokemonSpeciesListResponse> => {
  const response = await pokeApi.get<PokemonSpeciesListResponse>('pokemon-species', {
    params: { limit, offset },
  });
  return response.data;
};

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

export const getPokemonSpecies = async (
  idOrName: string | number
): Promise<PokemonSpeciesDetail> => {
  const response = await pokeApi.get<PokemonSpeciesDetail>(`pokemon-species/${idOrName}`);
  return response.data;
};

export const getPokemonDetails = async (
  idOrName: string | number
): Promise<PokemonDetail> => {
  const response = await pokeApi.get<PokemonDetail>(`pokemon/${idOrName}`);
  return response.data;
};

export const getEvolutionChain = async (
  url: string
): Promise<EvolutionChainResponse> => {
  // axios handles absolute URLs automatically by ignoring the baseURL
  const response = await pokeApi.get<EvolutionChainResponse>(url);
  return response.data;
};
