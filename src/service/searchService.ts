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

export const buildPokemonSearchIndex = async (): Promise<PokemonSearchIndexEntry[]> => {
  const speciesList = await getAllPokemonSpeciesList(); // Obtengo los pokemon
  const index: PokemonSearchIndexEntry[] = []; // Crea un array vacio

  for (let i = 0; i < speciesList.length; i += SEARCH_INDEX_CHUNK_SIZE) {
    const chunk = speciesList.slice(i, i + SEARCH_INDEX_CHUNK_SIZE); // usamos slice para obtener un subconjunto de la lista de especies
    const speciesDetails = await Promise.all(
      chunk.map((item) => getPokemonSpecies(item.name))
    );

    index.push( // para añadir los nuevos resultados
      ...speciesDetails.map((species) => ({
        id: species.id,
        name: species.name.toLowerCase(),
        localizedNames: SUPPORTED_LANGUAGES.reduce<Partial<Record<'en' | 'es' | 'ja', string>>>( // partial permite que si falte algun idioma no de error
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
