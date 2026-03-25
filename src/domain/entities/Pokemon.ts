// Domain Layer - Pokemon Entity
export interface PokemonType {
  name: string;
  url: string;
}

export interface PokemonStat {
  name: string;
  value: number;
}

export interface EvolutionStage {
  id: number;
  name: string;
  imageUrl: string;
  types: PokemonType[];
  minLevel: number | null;
}

export interface Pokemon {
  id: number;
  name: string;
  imageUrl: string;
  types: PokemonType[];
  stats: PokemonStat[];
  height: number; // in decimetres
  weight: number; // in hectograms
  abilities: string[];
  description: string;
  category: string;
  genderRate: number; // -1 = genderless, 0-8 scale (0 = all male, 8 = all female)
  evolutionChain: EvolutionStage[];
}

export interface PokemonListItem {
  id: number;
  name: string;
  imageUrl: string;
  types: PokemonType[];
}
