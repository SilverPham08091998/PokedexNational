// Redux - Game Data Actions
import { GameItem, GameVersion, GameVersionGroup, Machine } from '@domain/entities/GameData';
import { GameDataActionTypes } from './types';

// ─── Init (trigger all fetches at app startup) ──────────
export const initGameData = () => ({
  type: GameDataActionTypes.INIT_GAME_DATA as const,
});

// ─── Items ──────────────────────────────────────────────
export const fetchItemsRequest = () => ({
  type: GameDataActionTypes.FETCH_ITEMS_REQUEST as const,
});

export const fetchItemsSuccess = (items: GameItem[]) => ({
  type: GameDataActionTypes.FETCH_ITEMS_SUCCESS as const,
  payload: items,
});

export const fetchItemsFailure = (error: string) => ({
  type: GameDataActionTypes.FETCH_ITEMS_FAILURE as const,
  payload: error,
});

// ─── Machines (TM & HM) ────────────────────────────────
export const fetchMachinesRequest = () => ({
  type: GameDataActionTypes.FETCH_MACHINES_REQUEST as const,
});

export const fetchMachinesSuccess = (machines: Machine[]) => ({
  type: GameDataActionTypes.FETCH_MACHINES_SUCCESS as const,
  payload: machines,
});

export const fetchMachinesFailure = (error: string) => ({
  type: GameDataActionTypes.FETCH_MACHINES_FAILURE as const,
  payload: error,
});

// ─── Versions ───────────────────────────────────────────
export const fetchVersionsRequest = () => ({
  type: GameDataActionTypes.FETCH_VERSIONS_REQUEST as const,
});

export const fetchVersionsSuccess = (versions: GameVersion[]) => ({
  type: GameDataActionTypes.FETCH_VERSIONS_SUCCESS as const,
  payload: versions,
});

export const fetchVersionsFailure = (error: string) => ({
  type: GameDataActionTypes.FETCH_VERSIONS_FAILURE as const,
  payload: error,
});

// ─── Version Groups ─────────────────────────────────────
export const fetchVersionGroupsRequest = () => ({
  type: GameDataActionTypes.FETCH_VERSION_GROUPS_REQUEST as const,
});

export const fetchVersionGroupsSuccess = (groups: GameVersionGroup[]) => ({
  type: GameDataActionTypes.FETCH_VERSION_GROUPS_SUCCESS as const,
  payload: groups,
});

export const fetchVersionGroupsFailure = (error: string) => ({
  type: GameDataActionTypes.FETCH_VERSION_GROUPS_FAILURE as const,
  payload: error,
});

// ─── Action union type ──────────────────────────────────
export type GameDataAction =
  | ReturnType<typeof initGameData>
  | ReturnType<typeof fetchItemsRequest>
  | ReturnType<typeof fetchItemsSuccess>
  | ReturnType<typeof fetchItemsFailure>
  | ReturnType<typeof fetchMachinesRequest>
  | ReturnType<typeof fetchMachinesSuccess>
  | ReturnType<typeof fetchMachinesFailure>
  | ReturnType<typeof fetchVersionsRequest>
  | ReturnType<typeof fetchVersionsSuccess>
  | ReturnType<typeof fetchVersionsFailure>
  | ReturnType<typeof fetchVersionGroupsRequest>
  | ReturnType<typeof fetchVersionGroupsSuccess>
  | ReturnType<typeof fetchVersionGroupsFailure>;
