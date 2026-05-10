// Redux - Game Data Reducer
import { GameItem, GameVersion, GameVersionGroup, Machine } from '@domain/entities/GameData';
import { GameDataActionTypes } from './types';
import { GameDataAction } from './actions';

export interface GameDataState {
  /** All game items */
  items: GameItem[];
  isLoadingItems: boolean;
  itemsError: string | null;

  /** All TM & HM machines */
  machines: Machine[];
  isLoadingMachines: boolean;
  machinesError: string | null;

  /** All game versions */
  versions: GameVersion[];
  isLoadingVersions: boolean;
  versionsError: string | null;

  /** All version groups */
  versionGroups: GameVersionGroup[];
  isLoadingVersionGroups: boolean;
  versionGroupsError: string | null;

  /** Whether initial data load has been triggered */
  initialized: boolean;
}

const initialState: GameDataState = {
  items: [],
  isLoadingItems: false,
  itemsError: null,

  machines: [],
  isLoadingMachines: false,
  machinesError: null,

  versions: [],
  isLoadingVersions: false,
  versionsError: null,

  versionGroups: [],
  isLoadingVersionGroups: false,
  versionGroupsError: null,

  initialized: false,
};

export const gameDataReducer = (
  state: GameDataState = initialState,
  action: GameDataAction,
): GameDataState => {
  switch (action.type) {
    // ─── Init ────────────────────────────────────────────
    case GameDataActionTypes.INIT_GAME_DATA:
      return { ...state, initialized: true };

    // ─── Items ───────────────────────────────────────────
    case GameDataActionTypes.FETCH_ITEMS_REQUEST:
      return { ...state, isLoadingItems: true, itemsError: null };

    case GameDataActionTypes.FETCH_ITEMS_SUCCESS:
      return { ...state, isLoadingItems: false, items: action.payload };

    case GameDataActionTypes.FETCH_ITEMS_FAILURE:
      return { ...state, isLoadingItems: false, itemsError: action.payload };

    // ─── Machines ────────────────────────────────────────
    case GameDataActionTypes.FETCH_MACHINES_REQUEST:
      return { ...state, isLoadingMachines: true, machinesError: null };

    case GameDataActionTypes.FETCH_MACHINES_SUCCESS:
      return { ...state, isLoadingMachines: false, machines: action.payload };

    case GameDataActionTypes.FETCH_MACHINES_FAILURE:
      return { ...state, isLoadingMachines: false, machinesError: action.payload };

    // ─── Versions ────────────────────────────────────────
    case GameDataActionTypes.FETCH_VERSIONS_REQUEST:
      return { ...state, isLoadingVersions: true, versionsError: null };

    case GameDataActionTypes.FETCH_VERSIONS_SUCCESS:
      return { ...state, isLoadingVersions: false, versions: action.payload };

    case GameDataActionTypes.FETCH_VERSIONS_FAILURE:
      return { ...state, isLoadingVersions: false, versionsError: action.payload };

    // ─── Version Groups ──────────────────────────────────
    case GameDataActionTypes.FETCH_VERSION_GROUPS_REQUEST:
      return { ...state, isLoadingVersionGroups: true, versionGroupsError: null };

    case GameDataActionTypes.FETCH_VERSION_GROUPS_SUCCESS:
      return { ...state, isLoadingVersionGroups: false, versionGroups: action.payload };

    case GameDataActionTypes.FETCH_VERSION_GROUPS_FAILURE:
      return { ...state, isLoadingVersionGroups: false, versionGroupsError: action.payload };

    default:
      return state;
  }
};
