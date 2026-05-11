import { pokemonReducer, PokemonState, TEAM_MAX_SIZE } from '@redux/pokemon/reducer';
import {
  fetchPokemonRequest, fetchPokemonSuccess, fetchPokemonFailure,
  fetchPokemonDetailRequest, fetchPokemonDetailSuccess, fetchPokemonDetailFailure,
  toggleFavorite, setFavorites,
  addToTeam, removeFromTeam, setTeam,
  setTypeFilter, setSortOrder, clearFilters,
  setSearchQuery, setSelectedRegion, clearPokemonError,
} from '@redux/pokemon/actions';
import { PokemonListItem, Pokemon } from '@domain/entities/Pokemon';
import { defaultEVs, defaultIVs } from '@domain/entities/TeamSlot';

const base: PokemonState = (pokemonReducer as any)(undefined, { type: '@@INIT' });

const makeSlot = (pokemonId: number) => ({
  pokemonId, heldItem: null, moves: [], evs: defaultEVs(), ivs: defaultIVs(),
});

const mockListItem: PokemonListItem = {
  id: 1, name: 'bulbasaur', imageUrl: 'http://img/1.png',
  types: [{ name: 'grass', url: '' }],
};

const mockPokemon: Pokemon = {
  id: 1, name: 'bulbasaur', imageUrl: 'http://img/1.png',
  types: [{ name: 'grass', url: '' }],
  stats: [], height: 7, weight: 69, abilities: [],
  description: '', category: '', genderRate: 4, evolutionChain: [], moves: [],
};

describe('pokemonReducer', () => {
  it('should_returnInitialState_when_unknownAction', () => {
    expect(pokemonReducer(undefined, { type: '@@INIT' } as any)).toEqual(base);
  });

  describe('fetch list', () => {
    it('should_setLoadingTrue_when_fetchRequest', () => {
      const s = pokemonReducer(base, fetchPokemonRequest(1, 151));
      expect(s.isLoadingList).toBe(true);
      expect(s.error).toBeNull();
    });

    it('should_storePokemonByRegion_when_fetchSuccess', () => {
      const s = pokemonReducer(
        { ...base, isLoadingList: true },
        fetchPokemonSuccess(1, [mockListItem]),
      );
      expect(s.isLoadingList).toBe(false);
      expect(s.pokemonByRegion[1]).toEqual([mockListItem]);
    });

    it('should_setError_when_fetchFailure', () => {
      const s = pokemonReducer({ ...base, isLoadingList: true }, fetchPokemonFailure('err'));
      expect(s.isLoadingList).toBe(false);
      expect(s.error).toBe('err');
    });
  });

  describe('fetch detail', () => {
    it('should_setLoadingDetail_when_detailRequest', () => {
      const s = pokemonReducer(base, fetchPokemonDetailRequest(1));
      expect(s.isLoadingDetail).toBe(true);
    });

    it('should_storePokemonDetail_when_detailSuccess', () => {
      const s = pokemonReducer(
        { ...base, isLoadingDetail: true },
        fetchPokemonDetailSuccess(mockPokemon),
      );
      expect(s.isLoadingDetail).toBe(false);
      expect(s.pokemonDetails[1]).toEqual(mockPokemon);
    });

    it('should_setError_when_detailFailure', () => {
      const s = pokemonReducer(
        { ...base, isLoadingDetail: true },
        fetchPokemonDetailFailure('fail'),
      );
      expect(s.isLoadingDetail).toBe(false);
      expect(s.error).toBe('fail');
    });
  });

  describe('favorites', () => {
    it('should_addFavorite_when_notInList', () => {
      const s = pokemonReducer(base, toggleFavorite(1));
      expect(s.favoriteIds).toContain(1);
    });

    it('should_removeFavorite_when_alreadyInList', () => {
      const s = pokemonReducer({ ...base, favoriteIds: [1] }, toggleFavorite(1));
      expect(s.favoriteIds).not.toContain(1);
    });

    it('should_setFavorites_when_setFavoritesDispatched', () => {
      const s = pokemonReducer(base, setFavorites([2, 3]));
      expect(s.favoriteIds).toEqual([2, 3]);
    });
  });

  describe('team', () => {
    it('should_addToTeam_when_teamHasSpace', () => {
      const s = pokemonReducer(base, addToTeam(1));
      expect(s.teamSlots.map((x) => x.pokemonId)).toContain(1);
    });

    it('should_notDuplicate_when_alreadyInTeam', () => {
      const s1 = pokemonReducer(base, addToTeam(1));
      const s2 = pokemonReducer(s1, addToTeam(1));
      expect(s2.teamSlots).toHaveLength(1);
    });

    it('should_notExceedMax_when_teamFull', () => {
      let s = base;
      for (let i = 1; i <= TEAM_MAX_SIZE; i++) s = pokemonReducer(s, addToTeam(i));
      const s7 = pokemonReducer(s, addToTeam(99));
      expect(s7.teamSlots).toHaveLength(TEAM_MAX_SIZE);
    });

    it('should_removeFromTeam_when_pokemonInTeam', () => {
      const s1 = pokemonReducer(pokemonReducer(base, addToTeam(1)), addToTeam(2));
      const s2 = pokemonReducer(s1, removeFromTeam(1));
      expect(s2.teamSlots.map((x) => x.pokemonId)).toEqual([2]);
    });

    it('should_noChange_when_removeNotInTeam', () => {
      const s1 = pokemonReducer(base, addToTeam(1));
      const s2 = pokemonReducer(s1, removeFromTeam(99));
      expect(s2.teamSlots).toHaveLength(1);
    });

    it('should_setTeam_when_setTeamDispatched', () => {
      const slots = [makeSlot(10), makeSlot(20)];
      const s = pokemonReducer(base, setTeam(slots));
      expect(s.teamSlots.map((x) => x.pokemonId)).toEqual([10, 20]);
    });

    it('should_TEAM_MAX_SIZE_be_6', () => {
      expect(TEAM_MAX_SIZE).toBe(6);
    });
  });

  describe('filters', () => {
    it('should_setTypeFilter', () => {
      const s = pokemonReducer(base, setTypeFilter('fire'));
      expect(s.typeFilter).toBe('fire');
    });

    it('should_clearTypeFilter_when_null', () => {
      const s = pokemonReducer({ ...base, typeFilter: 'fire' }, setTypeFilter(null));
      expect(s.typeFilter).toBeNull();
    });

    it('should_setSortOrder', () => {
      const s = pokemonReducer(base, setSortOrder('name_asc'));
      expect(s.sortOrder).toBe('name_asc');
    });

    it('should_clearFilters_when_clearFiltersDispatched', () => {
      const dirty = { ...base, typeFilter: 'fire', sortOrder: 'name_desc' as const };
      const s = pokemonReducer(dirty, clearFilters());
      expect(s.typeFilter).toBeNull();
      expect(s.sortOrder).toBe('number_asc');
    });
  });

  it('should_setSearchQuery', () => {
    expect(pokemonReducer(base, setSearchQuery('pika')).searchQuery).toBe('pika');
  });

  it('should_setSelectedRegion', () => {
    expect(pokemonReducer(base, setSelectedRegion(3)).selectedRegionId).toBe(3);
  });

  it('should_clearError', () => {
    const s = pokemonReducer({ ...base, error: 'oops' }, clearPokemonError());
    expect(s.error).toBeNull();
  });
});
