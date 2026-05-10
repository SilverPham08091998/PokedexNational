// Domain Layer - Game Data Entities (Items, Machines/TM&HM, Versions)

export interface GameItem {
  id: number;
  name: string;
  /** Sprite URL for the item */
  spriteUrl: string | null;
  /** Category name, e.g. "pokeballs", "medicine" */
  category: string;
  /** Short effect description (English) */
  effect: string;
  /** Cost in Pokédollars */
  cost: number;
}

export interface Machine {
  id: number;
  /** e.g. "tm01", "hm03" */
  machineName: string;
  /** The move this TM/HM teaches */
  moveName: string;
  /** The move type (fire, water, etc.) — fetched from move detail */
  moveType: string | null;
  /** The version group this machine belongs to */
  versionGroup: string;
}

export interface GameVersion {
  id: number;
  /** e.g. "red", "blue", "sword" */
  name: string;
  /** The version group name, e.g. "red-blue", "sword-shield" */
  versionGroup: string;
  /** The generation, e.g. "generation-i" */
  generation: string;
}

export interface GameVersionGroup {
  id: number;
  name: string;
  generation: string;
  versions: Pick<GameVersion, 'id' | 'name'>[];
}
