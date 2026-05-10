import { gameDataReducer, GameDataState } from '@redux/gameData/reducer';
import {
  initGameData,
  fetchItemsRequest,
  fetchItemsSuccess,
  fetchItemsFailure,
  fetchMachinesRequest,
  fetchMachinesSuccess,
  fetchMachinesFailure,
  fetchVersionsRequest,
  fetchVersionsSuccess,
  fetchVersionsFailure,
  fetchVersionGroupsRequest,
  fetchVersionGroupsSuccess,
  fetchVersionGroupsFailure,
} from '@redux/gameData/actions';
import { GameItem, Machine, GameVersion, GameVersionGroup } from '@domain/entities/GameData';

const base: GameDataState = {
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

const mockItem: GameItem = { id: 1, name: 'poke-ball', imageUrl: '', effect: '' };
const mockMachine: Machine = {
  id: 1,
  itemName: 'tm01',
  moveId: 1,
  moveName: 'cut',
  versionGroup: 'red-blue',
};
const mockVersion: GameVersion = { id: 1, name: 'red', versionGroupName: 'red-blue' };
const mockVersionGroup: GameVersionGroup = {
  id: 1,
  name: 'red-blue',
  versions: ['red', 'blue'],
  generationName: 'generation-i',
};

describe('gameDataReducer', () => {
  it('should_returnInitialState_when_unknownAction', () => {
    expect(gameDataReducer(undefined, { type: '@@INIT' } as any)).toEqual(base);
  });

  it('should_setInitialized_when_initGameData', () => {
    expect(gameDataReducer(base, initGameData()).initialized).toBe(true);
  });

  // ─── Items ────────────────────────────────────────────────────
  it('should_setLoadingItems_when_fetchItemsRequest', () => {
    const s = gameDataReducer(base, fetchItemsRequest());
    expect(s.isLoadingItems).toBe(true);
    expect(s.itemsError).toBeNull();
  });

  it('should_setItems_when_fetchItemsSuccess', () => {
    const s = gameDataReducer({ ...base, isLoadingItems: true }, fetchItemsSuccess([mockItem]));
    expect(s.isLoadingItems).toBe(false);
    expect(s.items).toEqual([mockItem]);
  });

  it('should_setItemsError_when_fetchItemsFailure', () => {
    const s = gameDataReducer({ ...base, isLoadingItems: true }, fetchItemsFailure('err'));
    expect(s.isLoadingItems).toBe(false);
    expect(s.itemsError).toBe('err');
  });

  // ─── Machines ─────────────────────────────────────────────────
  it('should_setLoadingMachines_when_fetchMachinesRequest', () => {
    expect(gameDataReducer(base, fetchMachinesRequest()).isLoadingMachines).toBe(true);
  });

  it('should_setMachines_when_fetchMachinesSuccess', () => {
    const s = gameDataReducer(
      { ...base, isLoadingMachines: true },
      fetchMachinesSuccess([mockMachine]),
    );
    expect(s.isLoadingMachines).toBe(false);
    expect(s.machines).toEqual([mockMachine]);
  });

  it('should_setMachinesError_when_fetchMachinesFailure', () => {
    const s = gameDataReducer({ ...base, isLoadingMachines: true }, fetchMachinesFailure('err'));
    expect(s.machinesError).toBe('err');
  });

  // ─── Versions ─────────────────────────────────────────────────
  it('should_setLoadingVersions_when_fetchVersionsRequest', () => {
    expect(gameDataReducer(base, fetchVersionsRequest()).isLoadingVersions).toBe(true);
  });

  it('should_setVersions_when_fetchVersionsSuccess', () => {
    const s = gameDataReducer(
      { ...base, isLoadingVersions: true },
      fetchVersionsSuccess([mockVersion]),
    );
    expect(s.isLoadingVersions).toBe(false);
    expect(s.versions).toEqual([mockVersion]);
  });

  it('should_setVersionsError_when_fetchVersionsFailure', () => {
    const s = gameDataReducer({ ...base, isLoadingVersions: true }, fetchVersionsFailure('err'));
    expect(s.versionsError).toBe('err');
  });

  // ─── Version Groups ───────────────────────────────────────────
  it('should_setLoadingVersionGroups_when_fetchVersionGroupsRequest', () => {
    expect(gameDataReducer(base, fetchVersionGroupsRequest()).isLoadingVersionGroups).toBe(true);
  });

  it('should_setVersionGroups_when_fetchVersionGroupsSuccess', () => {
    const s = gameDataReducer(
      { ...base, isLoadingVersionGroups: true },
      fetchVersionGroupsSuccess([mockVersionGroup]),
    );
    expect(s.isLoadingVersionGroups).toBe(false);
    expect(s.versionGroups).toEqual([mockVersionGroup]);
  });

  it('should_setVersionGroupsError_when_fetchVersionGroupsFailure', () => {
    const s = gameDataReducer(
      { ...base, isLoadingVersionGroups: true },
      fetchVersionGroupsFailure('err'),
    );
    expect(s.versionGroupsError).toBe('err');
  });
});
