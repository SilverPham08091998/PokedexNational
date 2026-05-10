// Domain Layer - Pokemon Entity
export interface PokemonType {
  name: string;
  url: string;
}

export interface PokemonStat {
  name: string;
  value: number;
}

export interface PokemonMove {
  /** Move name, e.g. "thunderbolt" */
  name: string;
  /** How this move is learned: "level-up" | "machine" | "tutor" | "egg" */
  learnMethod: string;
  /** Level at which it is learned (0 for non-level-up) */
  levelLearnedAt: number;
  /** Version group in which this move is available, e.g. "sword-shield" */
  versionGroup: string;
  /** Machine item name if learnMethod=machine, e.g. "tm25", "hm01" */
  machineName: string | null;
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
  /** All moves this Pokémon can learn (across all version groups) */
  moves: PokemonMove[];
}

export interface PokemonListItem {
  id: number;
  name: string;
  imageUrl: string;
  types: PokemonType[];
}
