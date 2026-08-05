import type { AppLanguage } from '../i18n/languages';
import type { PokemonSearchIndexEntry } from '../types/pokemon';

export const MAX_SEARCH_RESULTS = 48;
export const MIN_SEARCH_LENGTH = 1;

export function extractResourceId(url: string): number {
  return parseInt(url.split('/').filter(Boolean).pop() || '0', 10);
}

export function normalizeSearchQuery(query: string): string {
  return query.trim().toLowerCase();
}

export function matchesPokemonSearch( //trae los resultados de la busqueda
  entry: PokemonSearchIndexEntry,
  query: string,
  language: AppLanguage
): boolean {
  const normalizedQuery = normalizeSearchQuery(query);
  if (normalizedQuery.length < MIN_SEARCH_LENGTH) return false;

  if (/^\d+$/.test(normalizedQuery)) {
    return entry.id.toString().startsWith(normalizedQuery);
  }

  if (entry.name.includes(normalizedQuery)) return true;

  const localizedName = entry.localizedNames[language]?.toLowerCase();
  if (localizedName?.includes(normalizedQuery)) return true;

  return Object.values(entry.localizedNames).some((name) =>
    name.toLowerCase().includes(normalizedQuery)
  );
}

export function filterSearchIndex(
  index: PokemonSearchIndexEntry[],
  query: string,
  language: AppLanguage,
  limit = MAX_SEARCH_RESULTS
): PokemonSearchIndexEntry[] {
  const normalizedQuery = normalizeSearchQuery(query);
  if (normalizedQuery.length < MIN_SEARCH_LENGTH) return [];

  const matches = index.filter((entry) => matchesPokemonSearch(entry, normalizedQuery, language));

  return matches
    .sort((a, b) => a.id - b.id)
    .slice(0, limit);
}
