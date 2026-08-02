export interface PokemonSpeciesListItem {
  name: string;
  url: string;
}

export interface PokemonSearchIndexEntry {
  id: number;
  name: string;
  localizedNames: Partial<Record<'en' | 'es' | 'ja', string>>;
}

export interface PokemonSpeciesListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonSpeciesListItem[];
}

export interface PokemonSpeciesDetail {
  id: number;
  name: string;
  color: {
    name: string;
  };
  names: {
    name: string;
    language: {
      name: string;
    };
  }[];
  flavor_text_entries: {
    flavor_text: string;
    language: {
      name: string;
    };
  }[];
  genera: {
    genus: string;
    language: {
      name: string;
    };
  }[];
  evolution_chain: {
    url: string;
  } | null;
}

export interface PokemonDetail {
  id: number;
  name: string;
  height: number; // in decimeters
  weight: number; // in hectograms
  sprites: {
    front_default: string | null;
    other?: {
      'official-artwork'?: {
        front_default: string | null;
      };
    };
  };
  types: {
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }[];
  stats: {
    base_stat: number;
    effort: number;
    stat: {
      name: string;
      url: string;
    };
  }[];
  abilities: {
    ability: {
      name: string;
      url: string;
    };
    is_hidden: boolean;
    slot: number;
  }[];
}

export interface EvolutionNode {
  is_baby: boolean;
  species: {
    name: string;
    url: string;
  };
  evolves_to: EvolutionNode[];
  evolution_details: {
    trigger: {
      name: string;
      url: string;
    };
    min_level?: number | null;
    item?: {
      name: string;
      url: string;
    } | null;
  }[];
}

export interface EvolutionChainResponse {
  id: number;
  chain: EvolutionNode;
}

// Model for a single stage in an evolution chain
export interface EvolutionStage {
  id: number;
  name: string;
  displayName: string;
  imageUrl: string;
}

// Combined model for the display card, list, carousel, and search results
export interface PokemonSummary {
  id: number;
  name: string;
  displayName: string;
  imageUrl: string;
  types: string[];
  color: string;
}
