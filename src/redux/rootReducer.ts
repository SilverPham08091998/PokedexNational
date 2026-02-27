// Redux - Root Reducer
import { combineReducers } from '@reduxjs/toolkit';
import { authReducer } from './auth/reducer';
import { pokemonReducer } from './pokemon/reducer';

const rootReducer = combineReducers({
  auth: authReducer,
  pokemon: pokemonReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
