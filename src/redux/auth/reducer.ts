// Redux - Auth Reducer
import { User } from '@domain/entities/User';
import { AuthAction } from './actions';
import {
  AUTH_SIGN_IN_REQUEST,
  AUTH_SIGN_IN_SUCCESS,
  AUTH_SIGN_IN_FAILURE,
  AUTH_SIGN_UP_REQUEST,
  AUTH_SIGN_UP_SUCCESS,
  AUTH_SIGN_UP_FAILURE,
  AUTH_SIGN_IN_GOOGLE_REQUEST,
  AUTH_SIGN_IN_GOOGLE_SUCCESS,
  AUTH_SIGN_IN_GOOGLE_FAILURE,
  AUTH_SIGN_OUT_REQUEST,
  AUTH_SIGN_OUT_SUCCESS,
  AUTH_SIGN_OUT_FAILURE,
  AUTH_BIOMETRIC_SIGN_IN_REQUEST,
  AUTH_BIOMETRIC_SIGN_IN_SUCCESS,
  AUTH_BIOMETRIC_SIGN_IN_FAILURE,
  AUTH_CLEAR_ERROR,
} from './types';

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: null,
  isLoading: false,
  error: null,
  isAuthenticated: false,
};

export const authReducer = (state = initialState, action: AuthAction): AuthState => {
  switch (action.type) {
    case AUTH_SIGN_IN_REQUEST:
    case AUTH_SIGN_UP_REQUEST:
    case AUTH_SIGN_IN_GOOGLE_REQUEST:
    case AUTH_SIGN_OUT_REQUEST:
    case AUTH_BIOMETRIC_SIGN_IN_REQUEST:
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case AUTH_SIGN_IN_SUCCESS:
    case AUTH_SIGN_UP_SUCCESS:
    case AUTH_SIGN_IN_GOOGLE_SUCCESS:
    case AUTH_BIOMETRIC_SIGN_IN_SUCCESS:
      return {
        ...state,
        isLoading: false,
        user: action.payload,
        isAuthenticated: true,
        error: null,
      };

    case AUTH_SIGN_IN_FAILURE:
    case AUTH_SIGN_UP_FAILURE:
    case AUTH_SIGN_IN_GOOGLE_FAILURE:
    case AUTH_SIGN_OUT_FAILURE:
    case AUTH_BIOMETRIC_SIGN_IN_FAILURE:
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case AUTH_SIGN_OUT_SUCCESS:
      return {
        ...initialState,
      };

    case AUTH_CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };

    default:
      return state;
  }
};
