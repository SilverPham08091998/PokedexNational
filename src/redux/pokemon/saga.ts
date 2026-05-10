// Redux - Pokemon Saga (uses Application Use Cases)
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { REGIONS } from '@domain/entities/Region';
import { Pokemon, PokemonListItem } from '@domain/entities/Pokemon';
import { getPokemonDetailUseCase, getPokemonListUseCase } from '@di/container';
import { PokemonActionTypes } from './types';
import {
  addToTeam,
  fetchPokemonDetailFailure,
  fetchPokemonDetailSuccess,
  fetchPokemonFailure,
  fetchPokemonRequest,
  fetchPokemonSuccess,
  removeFromTeam,
  setFavorites,
  setTeam,
  toggleFavorite,
} from './actions';
import { RootState } from '../rootReducer';

// ─── MMKV helpers for favorites persistence ─────────────
import { MMKV } from 'react-native-mmkv';

const storage = new MMKV({ id: 'pokemon-favorites' });
const FAVORITES_KEY = 'favorite_ids';
const TEAM_KEY = 'team_ids';

function loadFavoritesFromStorage(): number[] {
  const raw = storage.getString(FAVORITES_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as number[];
  } catch {
    return [];
  }
}

function saveFavoritesToStorage(ids: number[]) {
  storage.set(FAVORITES_KEY, JSON.stringify(ids));
}

function loadTeamFromStorage(): number[] {
  const raw = storage.getString(TEAM_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as number[];
  } catch {
    return [];
  }
}

function saveTeamToStorage(ids: number[]) {
  storage.set(TEAM_KEY, JSON.stringify(ids));
}

// ─── Sagas ──────────────────────────────────────────────

function* fetchPokemonSaga(action: ReturnType<typeof fetchPokemonRequest>) {
  try {
    const { startId, endId } = action.payload;

    // Find region by range
    const region = REGIONS.find((r) => r.startId === startId && r.endId === endId);
    const regionId = region?.id ?? 0;

    // Call through Use Case (clean architecture)
    const pokemon: PokemonListItem[] = yield call(
      [getPokemonListUseCase, getPokemonListUseCase.execute],
      startId,
      endId,
    );

    yield put(fetchPokemonSuccess(regionId, pokemon));
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch Pokémon';
    yield put(fetchPokemonFailure(message));
  }
}

function* fetchPokemonDetailSaga(action: { type: string; payload: number }) {
  try {
    // Call through Use Case (clean architecture)
    const pokemon: Pokemon = yield call(
      [getPokemonDetailUseCase, getPokemonDetailUseCase.execute],
      action.payload,
    );
    yield put(fetchPokemonDetailSuccess(pokemon));
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch Pokémon detail';
    yield put(fetchPokemonDetailFailure(message));
  }
}

function* loadFavoritesSaga() {
  const ids = loadFavoritesFromStorage();
  yield put(setFavorites(ids));
}

function* toggleFavoriteSaga(_action: ReturnType<typeof toggleFavorite>) {
  // After reducer has updated, persist to MMKV
  const favoriteIds: number[] = yield select((state: RootState) => state.pokemon.favoriteIds);
  saveFavoritesToStorage(favoriteIds);
}

function* loadTeamSaga() {
  const ids = loadTeamFromStorage();
  yield put(setTeam(ids));
}

function* persistTeamSaga(
  _action: ReturnType<typeof addToTeam> | ReturnType<typeof removeFromTeam>,
) {
  const teamIds: number[] = yield select((state: RootState) => state.pokemon.teamIds);
  saveTeamToStorage(teamIds);
}

// ─── Watcher ────────────────────────────────────────────
export function* pokemonSaga() {
  yield takeLatest(PokemonActionTypes.FETCH_POKEMON_REQUEST, fetchPokemonSaga);
  yield takeLatest(PokemonActionTypes.FETCH_POKEMON_DETAIL_REQUEST, fetchPokemonDetailSaga);
  yield takeLatest(PokemonActionTypes.LOAD_FAVORITES, loadFavoritesSaga);
  yield takeLatest(PokemonActionTypes.TOGGLE_FAVORITE, toggleFavoriteSaga);
  yield takeLatest(PokemonActionTypes.LOAD_TEAM, loadTeamSaga);
  yield takeLatest(PokemonActionTypes.ADD_TO_TEAM, persistTeamSaga);
  yield takeLatest(PokemonActionTypes.REMOVE_FROM_TEAM, persistTeamSaga);
}
