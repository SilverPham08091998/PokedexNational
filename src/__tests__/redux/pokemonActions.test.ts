import { PokemonActionTypes } from '@redux/pokemon/types';
import {
  fetchPokemonRequest,
  fetchPokemonSuccess,
  fetchPokemonFailure,
  fetchPokemonDetailRequest,
  fetchPokemonDetailSuccess,
  fetchPokemonDetailFailure,
  toggleFavorite,
  loadFavorites,
  setFavorites,
  addToTeam,
  removeFromTeam,
  loadTeam,
  setTeam,
  setTypeFilter,
  setSortOrder,
  clearFilters,
  setSearchQuery,
  setSelectedRegion,
  clearPokemonError,
} from '@redux/pokemon/actions';
import { PokemonListItem } from '@domain/entities/Pokemon';

const item: PokemonListItem = {
  id: 25,
  name: 'pikachu',
  imageUrl: '',
  types: [{ name: 'electric', url: '' }],
};

describe('pokemonActions', () => {
  it('fetchPokemonRequest should carry startId and endId', () => {
    const a = fetchPokemonRequest(1, 151);
    expect(a.type).toBe(PokemonActionTypes.FETCH_POKEMON_REQUEST);
    expect(a.payload).toEqual({ startId: 1, endId: 151 });
  });

  it('fetchPokemonSuccess should carry regionId and pokemon', () => {
    const a = fetchPokemonSuccess(1, [item]);
    expect(a.type).toBe(PokemonActionTypes.FETCH_POKEMON_SUCCESS);
    expect(a.payload.regionId).toBe(1);
    expect(a.payload.pokemon).toEqual([item]);
  });

  it('fetchPokemonFailure should carry error string', () => {
    const a = fetchPokemonFailure('net err');
    expect(a.type).toBe(PokemonActionTypes.FETCH_POKEMON_FAILURE);
    expect(a.payload).toBe('net err');
  });

  it('fetchPokemonDetailRequest should carry id', () => {
    const a = fetchPokemonDetailRequest(25);
    expect(a.type).toBe(PokemonActionTypes.FETCH_POKEMON_DETAIL_REQUEST);
    expect(a.payload).toBe(25);
  });

  it('fetchPokemonDetailFailure should carry error', () => {
    const a = fetchPokemonDetailFailure('oops');
    expect(a.payload).toBe('oops');
  });

  it('toggleFavorite should carry pokemonId', () => {
    const a = toggleFavorite(25);
    expect(a.type).toBe(PokemonActionTypes.TOGGLE_FAVORITE);
    expect(a.payload).toBe(25);
  });

  it('loadFavorites should have correct type', () => {
    expect(loadFavorites().type).toBe(PokemonActionTypes.LOAD_FAVORITES);
  });

  it('setFavorites should carry ids array', () => {
    const a = setFavorites([1, 2, 3]);
    expect(a.type).toBe(PokemonActionTypes.SET_FAVORITES);
    expect(a.payload).toEqual([1, 2, 3]);
  });

  it('addToTeam should carry pokemonId', () => {
    const a = addToTeam(25);
    expect(a.type).toBe(PokemonActionTypes.ADD_TO_TEAM);
    expect(a.payload).toBe(25);
  });

  it('removeFromTeam should carry pokemonId', () => {
    const a = removeFromTeam(25);
    expect(a.type).toBe(PokemonActionTypes.REMOVE_FROM_TEAM);
    expect(a.payload).toBe(25);
  });

  it('loadTeam should have correct type', () => {
    expect(loadTeam().type).toBe(PokemonActionTypes.LOAD_TEAM);
  });

  it('setTeam should carry ids', () => {
    const a = setTeam([1, 2]);
    expect(a.type).toBe(PokemonActionTypes.SET_TEAM);
    expect(a.payload).toEqual([1, 2]);
  });

  it('setTypeFilter should carry type name', () => {
    const a = setTypeFilter('fire');
    expect(a.type).toBe(PokemonActionTypes.SET_TYPE_FILTER);
    expect(a.payload).toBe('fire');
  });

  it('setTypeFilter should accept null', () => {
    expect(setTypeFilter(null).payload).toBeNull();
  });

  it('setSortOrder should carry order', () => {
    const a = setSortOrder('name_desc');
    expect(a.type).toBe(PokemonActionTypes.SET_SORT_ORDER);
    expect(a.payload).toBe('name_desc');
  });

  it('clearFilters should have correct type', () => {
    expect(clearFilters().type).toBe(PokemonActionTypes.CLEAR_FILTERS);
  });

  it('setSearchQuery should carry query', () => {
    expect(setSearchQuery('char').payload).toBe('char');
  });

  it('setSelectedRegion should carry regionId', () => {
    expect(setSelectedRegion(2).payload).toBe(2);
  });

  it('clearPokemonError should have correct type', () => {
    expect(clearPokemonError().type).toBe(PokemonActionTypes.CLEAR_POKEMON_ERROR);
  });
});
