// Redux - Game Data Saga
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { GameItem, GameVersion, GameVersionGroup, Machine } from '@domain/entities/GameData';
import {
  getAllItemsUseCase,
  getAllMachinesUseCase,
  getAllVersionGroupsUseCase,
  getAllVersionsUseCase,
} from '@di/container';
import { GameDataActionTypes } from './types';
import {
  fetchItemsFailure,
  fetchItemsRequest,
  fetchItemsSuccess,
  fetchMachinesFailure,
  fetchMachinesRequest,
  fetchMachinesSuccess,
  fetchVersionGroupsFailure,
  fetchVersionGroupsRequest,
  fetchVersionGroupsSuccess,
  fetchVersionsFailure,
  fetchVersionsRequest,
  fetchVersionsSuccess,
} from './actions';
import { RootState } from '../rootReducer';
// Re-import type for select
import type { GameDataState } from './reducer';

// ─── Individual fetch sagas ─────────────────────────────

function* fetchItemsSaga() {
  try {
    const items: GameItem[] = yield call([getAllItemsUseCase, getAllItemsUseCase.execute]);
    yield put(fetchItemsSuccess(items));
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch items';
    yield put(fetchItemsFailure(message));
  }
}

function* fetchMachinesSaga() {
  try {
    const machines: Machine[] = yield call([getAllMachinesUseCase, getAllMachinesUseCase.execute]);
    yield put(fetchMachinesSuccess(machines));
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch machines';
    yield put(fetchMachinesFailure(message));
  }
}

function* fetchVersionsSaga() {
  try {
    const versions: GameVersion[] = yield call([
      getAllVersionsUseCase,
      getAllVersionsUseCase.execute,
    ]);
    yield put(fetchVersionsSuccess(versions));
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch versions';
    yield put(fetchVersionsFailure(message));
  }
}

function* fetchVersionGroupsSaga() {
  try {
    const groups: GameVersionGroup[] = yield call([
      getAllVersionGroupsUseCase,
      getAllVersionGroupsUseCase.execute,
    ]);
    yield put(fetchVersionGroupsSuccess(groups));
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch version groups';
    yield put(fetchVersionGroupsFailure(message));
  }
}

// ─── Init saga – dispatches all fetches in parallel ─────

function* initGameDataSaga() {
  // Only fetch if data is not already loaded
  const state: GameDataState = yield select((s: RootState) => s.gameData);

  if (state.items.length === 0) {
    yield put(fetchItemsRequest());
  }
  if (state.machines.length === 0) {
    yield put(fetchMachinesRequest());
  }
  if (state.versions.length === 0) {
    yield put(fetchVersionsRequest());
  }
  if (state.versionGroups.length === 0) {
    yield put(fetchVersionGroupsRequest());
  }
}

// ─── Watcher ────────────────────────────────────────────
export function* gameDataSaga() {
  yield takeLatest(GameDataActionTypes.INIT_GAME_DATA, initGameDataSaga);
  yield takeLatest(GameDataActionTypes.FETCH_ITEMS_REQUEST, fetchItemsSaga);
  yield takeLatest(GameDataActionTypes.FETCH_MACHINES_REQUEST, fetchMachinesSaga);
  yield takeLatest(GameDataActionTypes.FETCH_VERSIONS_REQUEST, fetchVersionsSaga);
  yield takeLatest(GameDataActionTypes.FETCH_VERSION_GROUPS_REQUEST, fetchVersionGroupsSaga);
}
