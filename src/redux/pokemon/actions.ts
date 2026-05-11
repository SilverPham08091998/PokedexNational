// Redux - Pokemon Actions
import { PokemonActionTypes, SortOrder } from './types';
import { TeamSlot, EVStats, IVStats } from '@domain/entities/TeamSlot';
import { GameItem } from '@domain/entities/GameData';
import { PokemonMove } from '@domain/entities/Pokemon';

// ─── Fetch Pokémon by range ─────────────────────────────
export const fetchPokemonRequest = (startId: number, endId: number) => ({
  type: PokemonActionTypes.FETCH_POKEMON_REQUEST as const,
  payload: { startId, endId },
});

export const fetchPokemonSuccess = (
  regionId: number,
  pokemon: import('@domain/entities/Pokemon').PokemonListItem[],
) => ({
  type: PokemonActionTypes.FETCH_POKEMON_SUCCESS as const,
  payload: { regionId, pokemon },
});

export const fetchPokemonFailure = (error: string) => ({
  type: PokemonActionTypes.FETCH_POKEMON_FAILURE as const,
  payload: error,
});

// ─── Fetch Pokémon detail ───────────────────────────────
export const fetchPokemonDetailRequest = (id: number) => ({
  type: PokemonActionTypes.FETCH_POKEMON_DETAIL_REQUEST as const,
  payload: id,
});

export const fetchPokemonDetailSuccess = (pokemon: import('@domain/entities/Pokemon').Pokemon) => ({
  type: PokemonActionTypes.FETCH_POKEMON_DETAIL_SUCCESS as const,
  payload: pokemon,
});

export const fetchPokemonDetailFailure = (error: string) => ({
  type: PokemonActionTypes.FETCH_POKEMON_DETAIL_FAILURE as const,
  payload: error,
});

// ─── Favorites ──────────────────────────────────────────
export const toggleFavorite = (pokemonId: number) => ({
  type: PokemonActionTypes.TOGGLE_FAVORITE as const,
  payload: pokemonId,
});

export const loadFavorites = () => ({
  type: PokemonActionTypes.LOAD_FAVORITES as const,
});

export const setFavorites = (favoriteIds: number[]) => ({
  type: PokemonActionTypes.SET_FAVORITES as const,
  payload: favoriteIds,
});

// ─── Team ────────────────────────────────────────────────
export const addToTeam = (pokemonId: number) => ({
  type: PokemonActionTypes.ADD_TO_TEAM as const,
  payload: pokemonId,
});

export const removeFromTeam = (pokemonId: number) => ({
  type: PokemonActionTypes.REMOVE_FROM_TEAM as const,
  payload: pokemonId,
});

export const loadTeam = () => ({
  type: PokemonActionTypes.LOAD_TEAM as const,
});

export const setTeam = (teamSlots: TeamSlot[]) => ({
  type: PokemonActionTypes.SET_TEAM as const,
  payload: teamSlots,
});

export const setSlotItem = (slotIndex: number, item: GameItem | null) => ({
  type: PokemonActionTypes.SET_SLOT_ITEM as const,
  payload: { slotIndex, item },
});

export const setSlotMoves = (slotIndex: number, moves: PokemonMove[]) => ({
  type: PokemonActionTypes.SET_SLOT_MOVES as const,
  payload: { slotIndex, moves },
});

export const setSlotEVs = (slotIndex: number, evs: EVStats) => ({
  type: PokemonActionTypes.SET_SLOT_EVS as const,
  payload: { slotIndex, evs },
});

export const setSlotIVs = (slotIndex: number, ivs: IVStats) => ({
  type: PokemonActionTypes.SET_SLOT_IVS as const,
  payload: { slotIndex, ivs },
});

// ─── Filters ────────────────────────────────────────────
export const setTypeFilter = (typeName: string | null) => ({
  type: PokemonActionTypes.SET_TYPE_FILTER as const,
  payload: typeName,
});

export const setSortOrder = (order: SortOrder) => ({
  type: PokemonActionTypes.SET_SORT_ORDER as const,
  payload: order,
});

export const clearFilters = () => ({
  type: PokemonActionTypes.CLEAR_FILTERS as const,
});

// ─── Search ─────────────────────────────────────────────
export const setSearchQuery = (query: string) => ({
  type: PokemonActionTypes.SET_SEARCH_QUERY as const,
  payload: query,
});

// ─── Selected region ────────────────────────────────────
export const setSelectedRegion = (regionId: number) => ({
  type: PokemonActionTypes.SET_SELECTED_REGION as const,
  payload: regionId,
});

// ─── Clear error ────────────────────────────────────────
export const clearPokemonError = () => ({
  type: PokemonActionTypes.CLEAR_POKEMON_ERROR as const,
});

// ─── Action union type ──────────────────────────────────
export type PokemonAction =
  | ReturnType<typeof fetchPokemonRequest>
  | ReturnType<typeof fetchPokemonSuccess>
  | ReturnType<typeof fetchPokemonFailure>
  | ReturnType<typeof fetchPokemonDetailRequest>
  | ReturnType<typeof fetchPokemonDetailSuccess>
  | ReturnType<typeof fetchPokemonDetailFailure>
  | ReturnType<typeof toggleFavorite>
  | ReturnType<typeof loadFavorites>
  | ReturnType<typeof setFavorites>
  | ReturnType<typeof addToTeam>
  | ReturnType<typeof removeFromTeam>
  | ReturnType<typeof loadTeam>
  | ReturnType<typeof setTeam>
  | ReturnType<typeof setSlotItem>
  | ReturnType<typeof setSlotMoves>
  | ReturnType<typeof setSlotEVs>
  | ReturnType<typeof setSlotIVs>
  | ReturnType<typeof setTypeFilter>
  | ReturnType<typeof setSortOrder>
  | ReturnType<typeof clearFilters>
  | ReturnType<typeof setSearchQuery>
  | ReturnType<typeof setSelectedRegion>
  | ReturnType<typeof clearPokemonError>;
