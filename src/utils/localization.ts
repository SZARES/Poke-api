import type { AppLanguage } from '../i18n/languages';
import type { PokemonSpeciesDetail } from '../types/pokemon';
import { capitalize } from './stringUtils';

interface LocalizedEntry {
  language: { name: string };
}

export function getLocalizedEntry<T extends LocalizedEntry>(
  entries: T[],
  language: AppLanguage,
  fallbackLanguages: AppLanguage[] = ['en', 'es', 'ja']
): T | undefined {
  const preferred = [language, ...fallbackLanguages.filter((lang) => lang !== language)];

  for (const lang of preferred) {
    const entry = entries.find((item) => item.language.name === lang);
    if (entry) return entry;
  }

  return entries[0];
}

export function getLocalizedPokemonName(
  species: Pick<PokemonSpeciesDetail, 'name' | 'names'>,
  language: AppLanguage
): string {
  const localizedName = species.names
    ? getLocalizedEntry(species.names, language)?.name
    : undefined;

  return localizedName || capitalize(species.name);
}

export function getLocalizedFlavorText(
  species: Pick<PokemonSpeciesDetail, 'flavor_text_entries'>,
  language: AppLanguage,
  fallbackText: string
): string {
  const entry = getLocalizedEntry(species.flavor_text_entries, language);
  return entry ? entry.flavor_text.replace(/\f/g, ' ') : fallbackText;
}

export function getLocalizedGenus(
  species: Pick<PokemonSpeciesDetail, 'genera'>,
  language: AppLanguage,
  fallback = 'Pokémon'
): string {
  const entry = getLocalizedEntry(species.genera, language);
  return entry?.genus || fallback;
}
