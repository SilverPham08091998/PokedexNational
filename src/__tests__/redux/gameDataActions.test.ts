import { GameDataActionTypes } from '@redux/gameData/types';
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

const item: GameItem = { id: 1, name: 'poke-ball', imageUrl: '', effect: '' };
const machine: Machine = {
  id: 1,
  itemName: 'tm01',
  moveId: 1,
  moveName: 'cut',
  versionGroup: 'red-blue',
};
const version: GameVersion = { id: 1, name: 'red', versionGroupName: 'red-blue' };
const group: GameVersionGroup = {
  id: 1,
  name: 'red-blue',
  versions: ['red', 'blue'],
  generationName: 'generation-i',
};

describe('gameDataActions', () => {
  it('initGameData should have INIT_GAME_DATA type', () => {
    expect(initGameData().type).toBe(GameDataActionTypes.INIT_GAME_DATA);
  });

  it('fetchItemsRequest should have correct type', () => {
    expect(fetchItemsRequest().type).toBe(GameDataActionTypes.FETCH_ITEMS_REQUEST);
  });

  it('fetchItemsSuccess should carry items', () => {
    const a = fetchItemsSuccess([item]);
    expect(a.type).toBe(GameDataActionTypes.FETCH_ITEMS_SUCCESS);
    expect(a.payload).toEqual([item]);
  });

  it('fetchItemsFailure should carry error', () => {
    expect(fetchItemsFailure('err').payload).toBe('err');
  });

  it('fetchMachinesRequest should have correct type', () => {
    expect(fetchMachinesRequest().type).toBe(GameDataActionTypes.FETCH_MACHINES_REQUEST);
  });

  it('fetchMachinesSuccess should carry machines', () => {
    expect(fetchMachinesSuccess([machine]).payload).toEqual([machine]);
  });

  it('fetchMachinesFailure should carry error', () => {
    expect(fetchMachinesFailure('err').payload).toBe('err');
  });

  it('fetchVersionsRequest should have correct type', () => {
    expect(fetchVersionsRequest().type).toBe(GameDataActionTypes.FETCH_VERSIONS_REQUEST);
  });

  it('fetchVersionsSuccess should carry versions', () => {
    expect(fetchVersionsSuccess([version]).payload).toEqual([version]);
  });

  it('fetchVersionsFailure should carry error', () => {
    expect(fetchVersionsFailure('err').payload).toBe('err');
  });

  it('fetchVersionGroupsRequest should have correct type', () => {
    expect(fetchVersionGroupsRequest().type).toBe(GameDataActionTypes.FETCH_VERSION_GROUPS_REQUEST);
  });

  it('fetchVersionGroupsSuccess should carry groups', () => {
    expect(fetchVersionGroupsSuccess([group]).payload).toEqual([group]);
  });

  it('fetchVersionGroupsFailure should carry error', () => {
    expect(fetchVersionGroupsFailure('err').payload).toBe('err');
  });
});
