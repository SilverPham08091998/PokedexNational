// Redux - Pokemon Saga (uses Application Use Cases)
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { REGIONS } from '@domain/entities/Region';
import { Pokemon, PokemonListItem } from '@domain/entities/Pokemon';
import { TeamSlot } from '@domain/entities/TeamSlot';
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
  setSlotItem,
  setSlotMoves,
  setSlotEVs,
  setSlotIVs,
  toggleFavorite,
} from './actions';
import { RootState } from '../rootReducer';

import { MMKV } from 'react-native-mmkv';

const storage = new MMKV({ id: 'pokemon-favorites' });
const FAVORITES_KEY = 'favorite_ids';
const TEAM_SLOTS_KEY = 'team_slots';

function loadFavoritesFromStorage(): number[] {
  const raw = storage.getString(FAVORITES_KEY);
  if (!raw) return [];
  try { return JSON.parse(raw) as number[]; } catch { return []; }
}

function saveFavoritesToStorage(ids: number[]) {
  storage.set(FAVORITES_KEY, JSON.stringify(ids));
}

function loadTeamSlotsFromStorage(): TeamSlot[] {
  const raw = storage.getString(TEAM_SLOTS_KEY);
  if (!raw) return [];
  try { return JSON.parse(raw) as TeamSlot[]; } catch { return []; }
}

function saveTeamSlotsToStorage(slots: TeamSlot[]) {
  storage.set(TEAM_SLOTS_KEY, JSON.stringify(slots));
}

// ─── Sagas ──────────────────────────────────────────────

function* fetchPokemonSaga(action: ReturnType<typeof fetchPokemonRequest>) {
  try {
    const { startId, endId } = action.payload;
    const region = REGIONS.find((r) => r.startId === startId && r.endId === endId);
    const regionId = region?.id ?? 0;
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
  const favoriteIds: number[] = yield select((state: RootState) => state.pokemon.favoriteIds);
  saveFavoritesToStorage(favoriteIds);
}

function* loadTeamSaga() {
  const slots = loadTeamSlotsFromStorage();
  yield put(setTeam(slots));
}

function* persistTeamSaga(
  _action:
    | ReturnType<typeof addToTeam>
    | ReturnType<typeof removeFromTeam>
    | ReturnType<typeof setSlotItem>
    | ReturnType<typeof setSlotMoves>
    | ReturnType<typeof setSlotEVs>
    | ReturnType<typeof setSlotIVs>,
) {
  const teamSlots: TeamSlot[] = yield select((state: RootState) => state.pokemon.teamSlots);
  saveTeamSlotsToStorage(teamSlots);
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
  yield takeLatest(PokemonActionTypes.SET_SLOT_ITEM, persistTeamSaga);
  yield takeLatest(PokemonActionTypes.SET_SLOT_MOVES, persistTeamSaga);
  yield takeLatest(PokemonActionTypes.SET_SLOT_EVS, persistTeamSaga);
  yield takeLatest(PokemonActionTypes.SET_SLOT_IVS, persistTeamSaga);
}
