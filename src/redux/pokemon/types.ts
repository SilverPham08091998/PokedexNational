// Redux - Pokemon Action Types
export enum PokemonActionTypes {
  // Fetch Pokémon by region
  FETCH_POKEMON_REQUEST = 'pokemon/FETCH_POKEMON_REQUEST',
  FETCH_POKEMON_SUCCESS = 'pokemon/FETCH_POKEMON_SUCCESS',
  FETCH_POKEMON_FAILURE = 'pokemon/FETCH_POKEMON_FAILURE',

  // Fetch Pokémon detail
  FETCH_POKEMON_DETAIL_REQUEST = 'pokemon/FETCH_POKEMON_DETAIL_REQUEST',
  FETCH_POKEMON_DETAIL_SUCCESS = 'pokemon/FETCH_POKEMON_DETAIL_SUCCESS',
  FETCH_POKEMON_DETAIL_FAILURE = 'pokemon/FETCH_POKEMON_DETAIL_FAILURE',

  // Favorites
  TOGGLE_FAVORITE = 'pokemon/TOGGLE_FAVORITE',
  LOAD_FAVORITES = 'pokemon/LOAD_FAVORITES',
  SET_FAVORITES = 'pokemon/SET_FAVORITES',

  // Team slots (max 6 Pokémon, each with item/moves/EVs/IVs)
  ADD_TO_TEAM = 'pokemon/ADD_TO_TEAM',
  REMOVE_FROM_TEAM = 'pokemon/REMOVE_FROM_TEAM',
  LOAD_TEAM = 'pokemon/LOAD_TEAM',
  SET_TEAM = 'pokemon/SET_TEAM',
  SET_SLOT_ITEM = 'pokemon/SET_SLOT_ITEM',
  SET_SLOT_MOVES = 'pokemon/SET_SLOT_MOVES',
  SET_SLOT_EVS = 'pokemon/SET_SLOT_EVS',
  SET_SLOT_IVS = 'pokemon/SET_SLOT_IVS',

  // Filters
  SET_TYPE_FILTER = 'pokemon/SET_TYPE_FILTER',
  SET_SORT_ORDER = 'pokemon/SET_SORT_ORDER',
  CLEAR_FILTERS = 'pokemon/CLEAR_FILTERS',

  // Search
  SET_SEARCH_QUERY = 'pokemon/SET_SEARCH_QUERY',

  // Selected region
  SET_SELECTED_REGION = 'pokemon/SET_SELECTED_REGION',

  // Clear
  CLEAR_POKEMON_ERROR = 'pokemon/CLEAR_POKEMON_ERROR',
}

export type SortOrder = 'number_asc' | 'number_desc' | 'name_asc' | 'name_desc';
