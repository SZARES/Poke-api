import type { AppLanguage } from './languages';

export interface Translations {
  appTitle: string;
  allPokemon: string;
  searchResult: string;
  searchHint: string;
  searchPlaceholder: string;
  clearSearch: string;
  noResults: string;
  searchNotFound: (query: string) => string;
  loadError: string;
  retry: string;
  backToList: string;
  backToPokedex: string;
  back: string;
  featuredPokemon: string;
  featuredDescription: string;
  viewDetails: string;
  exploreCatalog: (total: number) => string;
  showingSearch: string;
  showingSearchResults: (count: number, query: string) => string;
  buildingSearchIndex: string;
  footer: (year: number) => string;
  footerQuote: string;
  footerTagline: string;
  footerQuickLinks: string;
  footerBrowseAll: string;
  footerLegendary: string;
  footerTypes: string;
  footerEvolutions: string;
  footerBackToTop: string;
  footerMadeWith: string;
  loadingPokedex: string;
  loadDetailError: string;
  pokemonNotFound: string;
  noImage: string;
  physicalData: string;
  height: string;
  weight: string;
  abilities: string;
  hiddenAbility: string;
  pokedexDescription: string;
  noDescription: string;
  baseStats: string;
  evolutionLine: string;
  previousPokemon: string;
  nextPokemon: string;
  goToPokemon: (index: number) => string;
  changeLanguage: string;
  stats: Record<string, string>;
  types: Record<string, string>;
}

const TYPE_NAMES: Record<AppLanguage, Record<string, string>> = {
  en: {
    normal: 'Normal', fire: 'Fire', water: 'Water', grass: 'Grass', electric: 'Electric',
    ice: 'Ice', fighting: 'Fighting', poison: 'Poison', ground: 'Ground', flying: 'Flying',
    psychic: 'Psychic', bug: 'Bug', rock: 'Rock', ghost: 'Ghost', dragon: 'Dragon',
    dark: 'Dark', steel: 'Steel', fairy: 'Fairy',
  },
  es: {
    normal: 'Normal', fire: 'Fuego', water: 'Agua', grass: 'Planta', electric: 'Eléctrico',
    ice: 'Hielo', fighting: 'Lucha', poison: 'Veneno', ground: 'Tierra', flying: 'Volador',
    psychic: 'Psíquico', bug: 'Bicho', rock: 'Roca', ghost: 'Fantasma', dragon: 'Dragón',
    dark: 'Siniestro', steel: 'Acero', fairy: 'Hada',
  },
  ja: {
    normal: 'ノーマル', fire: 'ほのお', water: 'みず', grass: 'くさ', electric: 'でんき',
    ice: 'こおり', fighting: 'かくとう', poison: 'どく', ground: 'じめん', flying: 'ひこう',
    psychic: 'エスパー', bug: 'むし', rock: 'いわ', ghost: 'ゴースト', dragon: 'ドラゴン',
    dark: 'あく', steel: 'はがね', fairy: 'フェアリー',
  },
};

const STAT_LABELS: Record<AppLanguage, Record<string, string>> = {
  en: {
    hp: 'HP', attack: 'Attack', defense: 'Defense',
    'special-attack': 'Sp. Atk', 'special-defense': 'Sp. Def', speed: 'Speed',
  },
  es: {
    hp: 'PS', attack: 'Ataque', defense: 'Defensa',
    'special-attack': 'At. Esp.', 'special-defense': 'Def. Esp.', speed: 'Velocidad',
  },
  ja: {
    hp: 'HP', attack: 'こうげき', defense: 'ぼうぎょ',
    'special-attack': 'とくこう', 'special-defense': 'とくぼう', speed: 'すばやさ',
  },
};

const TRANSLATIONS: Record<AppLanguage, Omit<Translations, 'stats' | 'types'>> = {
  en: {
    appTitle: 'PokéAPI Explorer',
    allPokemon: 'All Pokémon',
    searchResult: 'Search Result',
    searchHint: 'Showing the result for your search.',
    searchPlaceholder: 'Pokémon name or ID...',
    clearSearch: 'Clear search',
    noResults: 'No Pokémon found.',
    searchNotFound: (query) => `No Pokémon found with the name or ID "${query}".`,
    loadError: 'Could not load Pokémon. Please try again.',
    retry: 'Retry',
    backToList: 'Back to list',
    backToPokedex: 'Back to Pokédex',
    back: 'Back',
    featuredPokemon: 'Featured Pokémon',
    featuredDescription: 'Discover the abilities, stats, and full evolution line of this fascinating Pokémon!',
    viewDetails: 'View Details',
    exploreCatalog: (total) => `Explore the full catalog (${total} Pokémon species).`,
    showingSearch: 'Showing the result for your search.',
    showingSearchResults: (count, query) =>
      count === 1
        ? `Showing 1 Pokémon matching "${query}".`
        : `Showing ${count} Pokémon matching "${query}".`,
    buildingSearchIndex: 'Preparing search index...',
    footer: (year) => `PokéAPI Explorer © ${year}`,
    footerQuote: 'Gotta catch \'em all!',
    footerTagline: 'Explore the world of Pokémon with detailed stats, evolutions, and more.',
    footerQuickLinks: 'Quick Links',
    footerBrowseAll: 'Browse All Pokémon',
    footerLegendary: 'Legendary Pokémon',
    footerTypes: 'Types',
    footerEvolutions: 'Evolutions',
    footerBackToTop: 'Back to Top',
    footerMadeWith: 'Made with React, Vite & Tailwind CSS v4',
    loadingPokedex: 'Loading Pokédex data...',
    loadDetailError: 'Could not load Pokémon information. Please try again.',
    pokemonNotFound: 'Pokémon not found.',
    noImage: 'No Image',
    physicalData: 'Physical Data',
    height: 'Height',
    weight: 'Weight',
    abilities: 'Abilities',
    hiddenAbility: 'Hidden',
    pokedexDescription: 'Pokédex Description',
    noDescription: 'No description available.',
    baseStats: 'Base Stats',
    evolutionLine: 'Evolution Line',
    previousPokemon: 'Previous Pokémon',
    nextPokemon: 'Next Pokémon',
    goToPokemon: (index) => `Go to Pokémon ${index}`,
    changeLanguage: 'Change language',
  },
  es: {
    appTitle: 'PokéAPI Explorer',
    allPokemon: 'Todos los Pokémon',
    searchResult: 'Resultado de Búsqueda',
    searchHint: 'Mostrando el resultado para tu búsqueda.',
    searchPlaceholder: 'Nombre o ID del Pokémon...',
    clearSearch: 'Limpiar búsqueda',
    noResults: 'No se encontraron Pokémon.',
    searchNotFound: (query) => `No se encontró ningún Pokémon con el nombre o ID "${query}".`,
    loadError: 'No se pudieron cargar los Pokémon. Intenta de nuevo.',
    retry: 'Reintentar',
    backToList: 'Volver al listado',
    backToPokedex: 'Volver a la Pokédex',
    back: 'Volver',
    featuredPokemon: 'Pokémon Destacado',
    featuredDescription: '¡Descubre las habilidades, estadísticas y línea evolutiva completa de este fascinante Pokémon!',
    viewDetails: 'Ver Detalles',
    exploreCatalog: (total) => `Explora el catálogo completo (${total} especies Pokémon).`,
    showingSearch: 'Mostrando el resultado para tu búsqueda.',
    showingSearchResults: (count, query) =>
      count === 1
        ? `Mostrando 1 Pokémon que coincide con "${query}".`
        : `Mostrando ${count} Pokémon que coinciden con "${query}".`,
    buildingSearchIndex: 'Preparando índice de búsqueda...',
    footer: (year) => `PokéAPI Explorer © ${year}`,
    footerQuote: '¡Hazte con todos!',
    footerTagline: 'Explora el mundo Pokémon con estadísticas detalladas, evoluciones y más.',
    footerQuickLinks: 'Enlaces Rápidos',
    footerBrowseAll: 'Ver Todos los Pokémon',
    footerLegendary: 'Pokémon Legendarios',
    footerTypes: 'Tipos',
    footerEvolutions: 'Evoluciones',
    footerBackToTop: 'Volver Arriba',
    footerMadeWith: 'Creado con React, Vite y Tailwind CSS v4',
    loadingPokedex: 'Cargando datos de la Pokédex...',
    loadDetailError: 'No se pudo cargar la información del Pokémon. Inténtalo de nuevo.',
    pokemonNotFound: 'Pokémon no encontrado.',
    noImage: 'Sin Imagen',
    physicalData: 'Datos Físicos',
    height: 'Altura',
    weight: 'Peso',
    abilities: 'Habilidades',
    hiddenAbility: 'Oculta',
    pokedexDescription: 'Descripción de la Pokédex',
    noDescription: 'No hay descripción disponible.',
    baseStats: 'Estadísticas Base',
    evolutionLine: 'Línea Evolutiva',
    previousPokemon: 'Pokémon anterior',
    nextPokemon: 'Siguiente Pokémon',
    goToPokemon: (index) => `Ir al Pokémon ${index}`,
    changeLanguage: 'Cambiar idioma',
  },
  ja: {
    appTitle: 'PokéAPI Explorer',
    allPokemon: 'すべてのポケモン',
    searchResult: '検索結果',
    searchHint: '検索結果を表示しています。',
    searchPlaceholder: 'ポケモン名またはID...',
    clearSearch: '検索をクリア',
    noResults: 'ポケモンが見つかりませんでした。',
    searchNotFound: (query) => `名前またはID「${query}」のポケモンが見つかりませんでした。`,
    loadError: 'ポケモンを読み込めませんでした。もう一度お試しください。',
    retry: '再試行',
    backToList: '一覧に戻る',
    backToPokedex: 'ポケデックスに戻る',
    back: '戻る',
    featuredPokemon: '注目のポケモン',
    featuredDescription: 'このポケモンの能力、ステータス、進化の系統をチェックしよう！',
    viewDetails: '詳細を見る',
    exploreCatalog: (total) => `全カタログを探索（${total}種のポケモン）。`,
    showingSearch: '検索結果を表示しています。',
    showingSearchResults: (count, query) =>
      count === 1
        ? `「${query}」に一致するポケモンを1件表示しています。`
        : `「${query}」に一致するポケモンを${count}件表示しています。`,
    buildingSearchIndex: '検索インデックスを準備中...',
    footer: (year) => `PokéAPI Explorer © ${year}`,
    footerQuote: 'ポケモンゲットだぜ！',
    footerTagline: '詳細なステータス、進化、タイプなどでポケモンの世界を探索しよう。',
    footerQuickLinks: 'クイックリンク',
    footerBrowseAll: 'すべてのポケモン',
    footerLegendary: '伝説のポケモン',
    footerTypes: 'タイプ',
    footerEvolutions: '進化',
    footerBackToTop: 'トップに戻る',
    footerMadeWith: 'React、Vite、Tailwind CSS v4 で作成',
    loadingPokedex: 'ポケデックスデータを読み込み中...',
    loadDetailError: 'ポケモン情報を読み込めませんでした。もう一度お試しください。',
    pokemonNotFound: 'ポケモンが見つかりません。',
    noImage: '画像なし',
    physicalData: '物理データ',
    height: '高さ',
    weight: '重さ',
    abilities: '特性',
    hiddenAbility: '隠れ',
    pokedexDescription: 'ポケデックス説明',
    noDescription: '説明がありません。',
    baseStats: '基本ステータス',
    evolutionLine: '進化の系統',
    previousPokemon: '前のポケモン',
    nextPokemon: '次のポケモン',
    goToPokemon: (index) => `ポケモン ${index} へ`,
    changeLanguage: '言語を変更',
  },
};

export function getTranslations(language: AppLanguage): Translations {
  return {
    ...TRANSLATIONS[language],
    stats: STAT_LABELS[language],
    types: TYPE_NAMES[language],
  };
}
