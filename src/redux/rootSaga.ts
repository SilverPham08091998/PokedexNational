// Redux - Root Saga
import { all, fork } from 'redux-saga/effects';
import { authSaga } from './auth/saga';
import { pokemonSaga } from './pokemon/saga';
import { gameDataSaga } from './gameData/saga';

export default function* rootSaga() {
  yield all([fork(authSaga), fork(pokemonSaga), fork(gameDataSaga)]);
}
