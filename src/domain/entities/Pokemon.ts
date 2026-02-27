// Domain Layer - Pokemon Entity
export interface PokemonType {
  name: string;
  url: string;
}

export interface PokemonStat {
  name: string;
  value: number;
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
}

export interface PokemonListItem {
  id: number;
  name: string;
  imageUrl: string;
  types: PokemonType[];
}
