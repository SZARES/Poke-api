import pokeApi from '../api/pokeApi';
import type {
  PokemonSpeciesListResponse,
  PokemonSpeciesDetail,
  PokemonDetail,
  EvolutionChainResponse,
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
