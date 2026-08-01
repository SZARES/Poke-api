/** PokéAPI language codes — https://pokeapi.co/docs/v2#languages */
export type AppLanguage = 'en' | 'es' | 'ja';

export const SUPPORTED_LANGUAGES: {
  code: AppLanguage;
  label: string;
  nativeLabel: string;
}[] = [
  { code: 'en', label: 'English', nativeLabel: 'EN' },
  { code: 'es', label: 'Español', nativeLabel: 'ES' },
  { code: 'ja', label: '日本語', nativeLabel: 'JA' },
];

export const DEFAULT_LANGUAGE: AppLanguage = 'es';

export function isAppLanguage(value: string | null): value is AppLanguage {
  return value === 'en' || value === 'es' || value === 'ja';
}

export function getStoredLanguage(): AppLanguage {
  const saved = localStorage.getItem('language');
  return isAppLanguage(saved) ? saved : DEFAULT_LANGUAGE;
}
