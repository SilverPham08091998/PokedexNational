import { pokemonReducer, PokemonState, TEAM_MAX_SIZE } from '@redux/pokemon/reducer';
import {
  addToTeam, removeFromTeam, setTeam,
  setSlotItem, setSlotMoves, setSlotEVs, setSlotIVs,
} from '@redux/pokemon/actions';
import { defaultEVs, defaultIVs, EV_MAX_TOTAL, TEAM_MOVES_MAX } from '@domain/entities/TeamSlot';
import { GameItem } from '@domain/entities/GameData';
import { PokemonMove } from '@domain/entities/Pokemon';

const baseState: PokemonState = (pokemonReducer as any)(undefined, { type: '@@INIT' });

const makeItem = (id: number, category: string): GameItem => ({
  id, name: `item-${id}`, spriteUrl: null, category, effect: '', cost: 0,
});

const makeMove = (name: string): PokemonMove => ({
  name, learnMethod: 'level-up', levelLearnedAt: 1, versionGroup: 'sv', machineName: null,
});

describe('teamSlots reducer — ADD_TO_TEAM / REMOVE_FROM_TEAM', () => {
  it('should_addSlot_when_pokemonNotInTeam', () => {
    const s = pokemonReducer(baseState, addToTeam(1));
    expect(s.teamSlots).toHaveLength(1);
    expect(s.teamSlots[0].pokemonId).toBe(1);
  });

  it('should_initSlotWithDefaultEvsAndIvs', () => {
    const s = pokemonReducer(baseState, addToTeam(1));
    expect(s.teamSlots[0].evs).toEqual(defaultEVs());
    expect(s.teamSlots[0].ivs).toEqual(defaultIVs());
  });

  it('should_initSlotWithNullItemAndEmptyMoves', () => {
    const s = pokemonReducer(baseState, addToTeam(1));
    expect(s.teamSlots[0].heldItem).toBeNull();
    expect(s.teamSlots[0].moves).toEqual([]);
  });

  it('should_notAddDuplicate_when_pokemonAlreadyInTeam', () => {
    const s1 = pokemonReducer(baseState, addToTeam(1));
    const s2 = pokemonReducer(s1, addToTeam(1));
    expect(s2.teamSlots).toHaveLength(1);
  });

  it('should_notExceedMaxSize_when_teamFull', () => {
    let s = baseState;
    for (let i = 1; i <= TEAM_MAX_SIZE; i++) s = pokemonReducer(s, addToTeam(i));
    const s7 = pokemonReducer(s, addToTeam(99));
    expect(s7.teamSlots).toHaveLength(TEAM_MAX_SIZE);
  });

  it('should_removeSlot_when_removeFromTeam', () => {
    const s1 = pokemonReducer(baseState, addToTeam(1));
    const s2 = pokemonReducer(s1, removeFromTeam(1));
    expect(s2.teamSlots).toHaveLength(0);
  });

  it('should_setTeam_when_setTeamDispatched', () => {
    const slots = [{ pokemonId: 5, heldItem: null, moves: [], evs: defaultEVs(), ivs: defaultIVs() }];
    const s = pokemonReducer(baseState, setTeam(slots));
    expect(s.teamSlots).toEqual(slots);
  });
});

describe('teamSlots reducer — SET_SLOT_ITEM', () => {
  let stateWith2: PokemonState;
  beforeEach(() => {
    stateWith2 = pokemonReducer(pokemonReducer(baseState, addToTeam(1)), addToTeam(2));
  });

  it('should_setItem_when_regularItem', () => {
    const item = makeItem(1, 'held-items');
    const s = pokemonReducer(stateWith2, setSlotItem(0, item));
    expect(s.teamSlots[0].heldItem).toEqual(item);
  });

  it('should_clearItem_when_nullPassed', () => {
    const item = makeItem(1, 'held-items');
    const s1 = pokemonReducer(stateWith2, setSlotItem(0, item));
    const s2 = pokemonReducer(s1, setSlotItem(0, null));
    expect(s2.teamSlots[0].heldItem).toBeNull();
  });

  it('should_allowMegaStone_when_noneInOtherSlots', () => {
    const mega = makeItem(10, 'mega-stones');
    const s = pokemonReducer(stateWith2, setSlotItem(0, mega));
    expect(s.teamSlots[0].heldItem).toEqual(mega);
  });

  it('should_rejectSecondMegaStone_when_anotherSlotHasMega', () => {
    const mega1 = makeItem(10, 'mega-stones');
    const mega2 = makeItem(11, 'mega-stones');
    const s1 = pokemonReducer(stateWith2, setSlotItem(0, mega1));
    const s2 = pokemonReducer(s1, setSlotItem(1, mega2));
    expect(s2.teamSlots[1].heldItem).toBeNull();
  });

  it('should_allowZCrystal_when_noneInOtherSlots', () => {
    const zcrystal = makeItem(20, 'z-crystals');
    const s = pokemonReducer(stateWith2, setSlotItem(0, zcrystal));
    expect(s.teamSlots[0].heldItem).toEqual(zcrystal);
  });

  it('should_rejectSecondZCrystal_when_anotherSlotHasZCrystal', () => {
    const z1 = makeItem(20, 'z-crystals');
    const z2 = makeItem(21, 'z-crystals');
    const s1 = pokemonReducer(stateWith2, setSlotItem(0, z1));
    const s2 = pokemonReducer(s1, setSlotItem(1, z2));
    expect(s2.teamSlots[1].heldItem).toBeNull();
  });

  it('should_allowReplaceOwnMegaStone_with_different', () => {
    const mega1 = makeItem(10, 'mega-stones');
    const mega2 = makeItem(11, 'mega-stones');
    const s1 = pokemonReducer(stateWith2, setSlotItem(0, mega1));
    const s2 = pokemonReducer(s1, setSlotItem(0, mega2));
    expect(s2.teamSlots[0].heldItem?.id).toBe(11);
  });
});

describe('teamSlots reducer — SET_SLOT_MOVES', () => {
  let stateWith1: PokemonState;
  beforeEach(() => { stateWith1 = pokemonReducer(baseState, addToTeam(1)); });

  it('should_setMoves_when_validCount', () => {
    const moves = [makeMove('thunderbolt'), makeMove('ice-beam')];
    const s = pokemonReducer(stateWith1, setSlotMoves(0, moves));
    expect(s.teamSlots[0].moves).toHaveLength(2);
  });

  it('should_rejectMoves_when_moreThan6', () => {
    const moves = Array.from({ length: TEAM_MOVES_MAX + 1 }, (_, i) => makeMove(`move-${i}`));
    const s = pokemonReducer(stateWith1, setSlotMoves(0, moves));
    expect(s.teamSlots[0].moves).toHaveLength(0);
  });

  it('should_allowExactly6Moves', () => {
    const moves = Array.from({ length: TEAM_MOVES_MAX }, (_, i) => makeMove(`move-${i}`));
    const s = pokemonReducer(stateWith1, setSlotMoves(0, moves));
    expect(s.teamSlots[0].moves).toHaveLength(TEAM_MOVES_MAX);
  });
});

describe('teamSlots reducer — SET_SLOT_EVS', () => {
  let stateWith1: PokemonState;
  beforeEach(() => { stateWith1 = pokemonReducer(baseState, addToTeam(1)); });

  it('should_setEVs_when_totalBelowMax', () => {
    const evs = { hp: 252, atk: 252, def: 0, spAtk: 0, spDef: 0, spe: 0 };
    const s = pokemonReducer(stateWith1, setSlotEVs(0, evs));
    expect(s.teamSlots[0].evs).toEqual(evs);
  });

  it('should_allowExactlyMaxEVs', () => {
    const evs = { hp: 252, atk: 252, def: 20, spAtk: 0, spDef: 0, spe: 0 };
    expect(evs.hp + evs.atk + evs.def).toBe(524);
    const s = pokemonReducer(stateWith1, setSlotEVs(0, evs));
    expect(s.teamSlots[0].evs).toEqual(evs);
  });

  it('should_rejectEVs_when_totalExceedsMax', () => {
    const evs = { hp: 252, atk: 252, def: 21, spAtk: 0, spDef: 0, spe: 0 };
    expect(evs.hp + evs.atk + evs.def).toBe(525);
    const s = pokemonReducer(stateWith1, setSlotEVs(0, evs));
    expect(s.teamSlots[0].evs).toEqual(defaultEVs());
  });

  it('should_setEVs_when_allZeros', () => {
    const evs = defaultEVs();
    const s = pokemonReducer(stateWith1, setSlotEVs(0, evs));
    expect(s.teamSlots[0].evs).toEqual(evs);
  });
});

describe('teamSlots reducer — SET_SLOT_IVS', () => {
  let stateWith1: PokemonState;
  beforeEach(() => { stateWith1 = pokemonReducer(baseState, addToTeam(1)); });

  it('should_setIVs_when_allMax', () => {
    const ivs = { hp: 31, atk: 31, def: 31, spAtk: 31, spDef: 31, spe: 31 };
    const s = pokemonReducer(stateWith1, setSlotIVs(0, ivs));
    expect(s.teamSlots[0].ivs).toEqual(ivs);
  });

  it('should_setIVs_when_allZero', () => {
    const ivs = { hp: 0, atk: 0, def: 0, spAtk: 0, spDef: 0, spe: 0 };
    const s = pokemonReducer(stateWith1, setSlotIVs(0, ivs));
    expect(s.teamSlots[0].ivs).toEqual(ivs);
  });

  it('should_notAffectOtherSlots_when_updatingIVs', () => {
    const s1 = pokemonReducer(stateWith1, addToTeam(2));
    const ivs = { hp: 0, atk: 0, def: 0, spAtk: 0, spDef: 0, spe: 0 };
    const s2 = pokemonReducer(s1, setSlotIVs(0, ivs));
    expect(s2.teamSlots[1].ivs).toEqual(defaultIVs());
  });
});
