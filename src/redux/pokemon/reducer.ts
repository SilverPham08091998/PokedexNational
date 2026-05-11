// Redux - Pokemon Reducer
import { Pokemon, PokemonListItem } from '@domain/entities/Pokemon';
import { PokemonActionTypes, SortOrder } from './types';
import { PokemonAction } from './actions';
import { TeamSlot, defaultEVs, defaultIVs, totalEVs, isMegaStone, isZCrystal, EV_MAX_TOTAL, TEAM_MOVES_MAX } from '@domain/entities/TeamSlot';

export const TEAM_MAX_SIZE = 6;

export interface PokemonState {
  pokemonByRegion: Record<number, PokemonListItem[]>;
  selectedRegionId: number;
  pokemonDetails: Record<number, Pokemon>;
  favoriteIds: number[];
  teamSlots: TeamSlot[];
  typeFilter: string | null;
  sortOrder: SortOrder;
  searchQuery: string;
  isLoadingList: boolean;
  isLoadingDetail: boolean;
  error: string | null;
}

const initialState: PokemonState = {
  pokemonByRegion: {},
  selectedRegionId: 1,
  pokemonDetails: {},
  favoriteIds: [],
  teamSlots: [],
  typeFilter: null,
  sortOrder: 'number_asc',
  searchQuery: '',
  isLoadingList: false,
  isLoadingDetail: false,
  error: null,
};

export const pokemonReducer = (
  state: PokemonState = initialState,
  action: PokemonAction,
): PokemonState => {
  switch (action.type) {
    // ─── Fetch list ──────────────────────────────────────
    case PokemonActionTypes.FETCH_POKEMON_REQUEST:
      return { ...state, isLoadingList: true, error: null };

    case PokemonActionTypes.FETCH_POKEMON_SUCCESS:
      return {
        ...state,
        isLoadingList: false,
        pokemonByRegion: {
          ...state.pokemonByRegion,
          [action.payload.regionId]: action.payload.pokemon,
        },
      };

    case PokemonActionTypes.FETCH_POKEMON_FAILURE:
      return { ...state, isLoadingList: false, error: action.payload };

    // ─── Fetch detail ────────────────────────────────────
    case PokemonActionTypes.FETCH_POKEMON_DETAIL_REQUEST:
      return { ...state, isLoadingDetail: true, error: null };

    case PokemonActionTypes.FETCH_POKEMON_DETAIL_SUCCESS:
      return {
        ...state,
        isLoadingDetail: false,
        pokemonDetails: {
          ...state.pokemonDetails,
          [action.payload.id]: action.payload,
        },
      };

    case PokemonActionTypes.FETCH_POKEMON_DETAIL_FAILURE:
      return { ...state, isLoadingDetail: false, error: action.payload };

    // ─── Favorites ───────────────────────────────────────
    case PokemonActionTypes.TOGGLE_FAVORITE: {
      const id = action.payload;
      const isFav = state.favoriteIds.includes(id);
      return {
        ...state,
        favoriteIds: isFav
          ? state.favoriteIds.filter((fid) => fid !== id)
          : [...state.favoriteIds, id],
      };
    }

    case PokemonActionTypes.SET_FAVORITES:
      return { ...state, favoriteIds: action.payload };

    // ─── Team ────────────────────────────────────────────
    case PokemonActionTypes.ADD_TO_TEAM: {
      const id = action.payload;
      const alreadyIn = state.teamSlots.some((s) => s.pokemonId === id);
      if (alreadyIn || state.teamSlots.length >= TEAM_MAX_SIZE) return state;
      const newSlot: TeamSlot = {
        pokemonId: id,
        heldItem: null,
        moves: [],
        evs: defaultEVs(),
        ivs: defaultIVs(),
      };
      return { ...state, teamSlots: [...state.teamSlots, newSlot] };
    }

    case PokemonActionTypes.REMOVE_FROM_TEAM:
      return {
        ...state,
        teamSlots: state.teamSlots.filter((s) => s.pokemonId !== action.payload),
      };

    case PokemonActionTypes.SET_TEAM:
      return { ...state, teamSlots: action.payload };

    case PokemonActionTypes.SET_SLOT_ITEM: {
      const { slotIndex, item } = action.payload;
      if (item) {
        const otherSlots = state.teamSlots.filter((_, i) => i !== slotIndex);
        if (isMegaStone(item) && otherSlots.some((s) => s.heldItem && isMegaStone(s.heldItem))) {
          return state;
        }
        if (isZCrystal(item) && otherSlots.some((s) => s.heldItem && isZCrystal(s.heldItem))) {
          return state;
        }
      }
      return {
        ...state,
        teamSlots: state.teamSlots.map((slot, i) =>
          i === slotIndex ? { ...slot, heldItem: item } : slot,
        ),
      };
    }

    case PokemonActionTypes.SET_SLOT_MOVES: {
      const { slotIndex, moves } = action.payload;
      if (moves.length > TEAM_MOVES_MAX) return state;
      return {
        ...state,
        teamSlots: state.teamSlots.map((slot, i) =>
          i === slotIndex ? { ...slot, moves } : slot,
        ),
      };
    }

    case PokemonActionTypes.SET_SLOT_EVS: {
      const { slotIndex, evs } = action.payload;
      if (totalEVs(evs) > EV_MAX_TOTAL) return state;
      return {
        ...state,
        teamSlots: state.teamSlots.map((slot, i) =>
          i === slotIndex ? { ...slot, evs } : slot,
        ),
      };
    }

    case PokemonActionTypes.SET_SLOT_IVS: {
      const { slotIndex, ivs } = action.payload;
      return {
        ...state,
        teamSlots: state.teamSlots.map((slot, i) =>
          i === slotIndex ? { ...slot, ivs } : slot,
        ),
      };
    }

    // ─── Filters ─────────────────────────────────────────
    case PokemonActionTypes.SET_TYPE_FILTER:
      return { ...state, typeFilter: action.payload };

    case PokemonActionTypes.SET_SORT_ORDER:
      return { ...state, sortOrder: action.payload };

    case PokemonActionTypes.CLEAR_FILTERS:
      return { ...state, typeFilter: null, sortOrder: 'number_asc' };

    // ─── Search ──────────────────────────────────────────
    case PokemonActionTypes.SET_SEARCH_QUERY:
      return { ...state, searchQuery: action.payload };

    // ─── Selected region ─────────────────────────────────
    case PokemonActionTypes.SET_SELECTED_REGION:
      return { ...state, selectedRegionId: action.payload };

    // ─── Clear error ─────────────────────────────────────
    case PokemonActionTypes.CLEAR_POKEMON_ERROR:
      return { ...state, error: null };

    default:
      return state;
  }
};
