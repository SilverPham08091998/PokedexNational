// Redux - Pokemon Reducer
import { Pokemon, PokemonListItem } from '@domain/entities/Pokemon';
import { PokemonActionTypes, SortOrder } from './types';
import { PokemonAction } from './actions';

export const TEAM_MAX_SIZE = 6;

export interface PokemonState {
  /** Pokémon lists keyed by region ID */
  pokemonByRegion: Record<number, PokemonListItem[]>;
  /** Currently selected region ID */
  selectedRegionId: number;
  /** Detailed Pokémon data keyed by ID */
  pokemonDetails: Record<number, Pokemon>;
  /** Favorite Pokémon IDs */
  favoriteIds: number[];
  /** Team Pokémon IDs (max 6) */
  teamIds: number[];
  /** Active type filter (null = no filter) */
  typeFilter: string | null;
  /** Sort order */
  sortOrder: SortOrder;
  /** Search query */
  searchQuery: string;
  /** Loading states */
  isLoadingList: boolean;
  isLoadingDetail: boolean;
  /** Error */
  error: string | null;
}

const initialState: PokemonState = {
  pokemonByRegion: {},
  selectedRegionId: 1,
  pokemonDetails: {},
  favoriteIds: [],
  teamIds: [],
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
      if (state.teamIds.includes(id) || state.teamIds.length >= TEAM_MAX_SIZE) {
        return state;
      }
      return { ...state, teamIds: [...state.teamIds, id] };
    }

    case PokemonActionTypes.REMOVE_FROM_TEAM:
      return {
        ...state,
        teamIds: state.teamIds.filter((id) => id !== action.payload),
      };

    case PokemonActionTypes.SET_TEAM:
      return { ...state, teamIds: action.payload };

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
