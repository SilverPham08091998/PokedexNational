import { GameItem } from './GameData';
import { PokemonMove } from './Pokemon';

export const EV_MAX_TOTAL = 524;
export const EV_MAX_STAT = 252;
export const IV_MAX_STAT = 31;
export const TEAM_MOVES_MAX = 6;

export interface EVStats {
  hp: number;
  atk: number;
  def: number;
  spAtk: number;
  spDef: number;
  spe: number;
}

export interface IVStats {
  hp: number;
  atk: number;
  def: number;
  spAtk: number;
  spDef: number;
  spe: number;
}

export interface TeamSlot {
  pokemonId: number;
  heldItem: GameItem | null;
  moves: PokemonMove[];
  evs: EVStats;
  ivs: IVStats;
}

export const defaultEVs = (): EVStats => ({
  hp: 0, atk: 0, def: 0, spAtk: 0, spDef: 0, spe: 0,
});

export const defaultIVs = (): IVStats => ({
  hp: 31, atk: 31, def: 31, spAtk: 31, spDef: 31, spe: 31,
});

export const totalEVs = (evs: EVStats): number =>
  evs.hp + evs.atk + evs.def + evs.spAtk + evs.spDef + evs.spe;

export const isMegaStone = (item: GameItem): boolean => item.category === 'mega-stones';
export const isZCrystal = (item: GameItem): boolean => item.category === 'z-crystals';
