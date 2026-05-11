import { pokemonReducer, PokemonState, TEAM_MAX_SIZE } from '@redux/pokemon/reducer';
import { addToTeam, removeFromTeam, setTeam } from '@redux/pokemon/actions';
import { defaultEVs, defaultIVs } from '@domain/entities/TeamSlot';

const baseState: PokemonState = (pokemonReducer as any)(undefined, { type: '@@INIT' });

const makeSlot = (pokemonId: number) => ({
  pokemonId, heldItem: null, moves: [], evs: defaultEVs(), ivs: defaultIVs(),
});

describe('pokemonReducer — team (teamSlots)', () => {
  describe('ADD_TO_TEAM', () => {
    it('should_addSlot_when_teamIsEmpty', () => {
      const s = pokemonReducer(baseState, addToTeam(1));
      expect(s.teamSlots.map((x) => x.pokemonId)).toEqual([1]);
    });

    it('should_notDuplicate_when_pokemonAlreadyInTeam', () => {
      const s1 = pokemonReducer(baseState, addToTeam(1));
      const s2 = pokemonReducer(s1, addToTeam(1));
      expect(s2.teamSlots).toHaveLength(1);
    });

    it('should_notExceedMaxSize_when_teamIsFull', () => {
      let s = baseState;
      for (let i = 1; i <= TEAM_MAX_SIZE; i++) s = pokemonReducer(s, addToTeam(i));
      const s7 = pokemonReducer(s, addToTeam(99));
      expect(s7.teamSlots).toHaveLength(TEAM_MAX_SIZE);
      expect(s7.teamSlots.map((x) => x.pokemonId)).not.toContain(99);
    });

    it('should_addPokemon_when_teamHasSpace', () => {
      let s = baseState;
      for (let i = 1; i <= 5; i++) s = pokemonReducer(s, addToTeam(i));
      const s6 = pokemonReducer(s, addToTeam(6));
      expect(s6.teamSlots).toHaveLength(6);
    });
  });

  describe('REMOVE_FROM_TEAM', () => {
    it('should_removeSlot_when_pokemonInTeam', () => {
      let s = baseState;
      [1, 2, 3].forEach((id) => { s = pokemonReducer(s, addToTeam(id)); });
      s = pokemonReducer(s, removeFromTeam(2));
      expect(s.teamSlots.map((x) => x.pokemonId)).toEqual([1, 3]);
    });

    it('should_returnSameState_when_pokemonNotInTeam', () => {
      let s = baseState;
      [1, 2, 3].forEach((id) => { s = pokemonReducer(s, addToTeam(id)); });
      const result = pokemonReducer(s, removeFromTeam(99));
      expect(result.teamSlots).toHaveLength(3);
    });

    it('should_returnEmptyTeam_when_removingLastPokemon', () => {
      const s1 = pokemonReducer(baseState, addToTeam(1));
      const s2 = pokemonReducer(s1, removeFromTeam(1));
      expect(s2.teamSlots).toHaveLength(0);
    });
  });

  describe('SET_TEAM', () => {
    it('should_replaceTeamSlots_when_setTeamDispatched', () => {
      const slots = [makeSlot(10), makeSlot(20), makeSlot(30)];
      const s = pokemonReducer(baseState, setTeam(slots));
      expect(s.teamSlots.map((x) => x.pokemonId)).toEqual([10, 20, 30]);
    });

    it('should_clearTeam_when_emptyArrayProvided', () => {
      const s1 = pokemonReducer(pokemonReducer(baseState, addToTeam(1)), setTeam([]));
      expect(s1.teamSlots).toHaveLength(0);
    });
  });

  it('should_TEAM_MAX_SIZE_equal_6', () => {
    expect(TEAM_MAX_SIZE).toBe(6);
  });
});
