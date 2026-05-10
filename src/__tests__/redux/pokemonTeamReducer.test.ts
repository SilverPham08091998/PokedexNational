// Unit Tests - Pokemon Team Redux (reducer)
// Run: yarn jest (after setting up jest with: yarn add -D jest @types/jest ts-jest)

import { pokemonReducer, PokemonState, TEAM_MAX_SIZE } from '@redux/pokemon/reducer';
import { addToTeam, removeFromTeam, setTeam } from '@redux/pokemon/actions';

const baseState: PokemonState = {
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

describe('pokemonReducer — team', () => {
  // ─── addToTeam ───────────────────────────────────────
  describe('ADD_TO_TEAM', () => {
    it('should_addPokemonId_when_teamIsEmpty', () => {
      const result = pokemonReducer(baseState, addToTeam(1));
      expect(result.teamIds).toEqual([1]);
    });

    it('should_notDuplicate_when_pokemonAlreadyInTeam', () => {
      const state = { ...baseState, teamIds: [1] };
      const result = pokemonReducer(state, addToTeam(1));
      expect(result.teamIds).toEqual([1]);
    });

    it('should_notExceedMaxSize_when_teamIsFull', () => {
      const fullTeam = [1, 2, 3, 4, 5, 6];
      const state = { ...baseState, teamIds: fullTeam };
      const result = pokemonReducer(state, addToTeam(7));
      expect(result.teamIds).toHaveLength(TEAM_MAX_SIZE);
      expect(result.teamIds).not.toContain(7);
    });

    it('should_addPokemon_when_teamHasSpace', () => {
      const state = { ...baseState, teamIds: [1, 2, 3, 4, 5] };
      const result = pokemonReducer(state, addToTeam(6));
      expect(result.teamIds).toEqual([1, 2, 3, 4, 5, 6]);
    });
  });

  // ─── removeFromTeam ──────────────────────────────────
  describe('REMOVE_FROM_TEAM', () => {
    it('should_removePokemonId_when_pokemonInTeam', () => {
      const state = { ...baseState, teamIds: [1, 2, 3] };
      const result = pokemonReducer(state, removeFromTeam(2));
      expect(result.teamIds).toEqual([1, 3]);
    });

    it('should_returnSameState_when_pokemonNotInTeam', () => {
      const state = { ...baseState, teamIds: [1, 2, 3] };
      const result = pokemonReducer(state, removeFromTeam(99));
      expect(result.teamIds).toEqual([1, 2, 3]);
    });

    it('should_returnEmptyTeam_when_removingLastPokemon', () => {
      const state = { ...baseState, teamIds: [1] };
      const result = pokemonReducer(state, removeFromTeam(1));
      expect(result.teamIds).toEqual([]);
    });
  });

  // ─── setTeam ────────────────────────────────────────
  describe('SET_TEAM', () => {
    it('should_replaceTeamIds_when_setTeamDispatched', () => {
      const state = { ...baseState, teamIds: [1, 2] };
      const result = pokemonReducer(state, setTeam([10, 20, 30]));
      expect(result.teamIds).toEqual([10, 20, 30]);
    });

    it('should_clearTeam_when_emptyArrayProvided', () => {
      const state = { ...baseState, teamIds: [1, 2, 3] };
      const result = pokemonReducer(state, setTeam([]));
      expect(result.teamIds).toEqual([]);
    });
  });

  // ─── TEAM_MAX_SIZE ───────────────────────────────────
  it('should_TEAM_MAX_SIZE_equal_6', () => {
    expect(TEAM_MAX_SIZE).toBe(6);
  });
});
