// Redux - Auth Actions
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
import { User } from '@domain/entities/User';

// Sign In
export const signInRequest = (email: string, password: string) => ({
  type: AUTH_SIGN_IN_REQUEST as typeof AUTH_SIGN_IN_REQUEST,
  payload: { email, password },
});

export const signInSuccess = (user: User) => ({
  type: AUTH_SIGN_IN_SUCCESS as typeof AUTH_SIGN_IN_SUCCESS,
  payload: user,
});

export const signInFailure = (error: string) => ({
  type: AUTH_SIGN_IN_FAILURE as typeof AUTH_SIGN_IN_FAILURE,
  payload: error,
});

// Sign Up
export const signUpRequest = (email: string, password: string) => ({
  type: AUTH_SIGN_UP_REQUEST as typeof AUTH_SIGN_UP_REQUEST,
  payload: { email, password },
});

export const signUpSuccess = (user: User) => ({
  type: AUTH_SIGN_UP_SUCCESS as typeof AUTH_SIGN_UP_SUCCESS,
  payload: user,
});

export const signUpFailure = (error: string) => ({
  type: AUTH_SIGN_UP_FAILURE as typeof AUTH_SIGN_UP_FAILURE,
  payload: error,
});

// Sign In with Google
export const signInGoogleRequest = () => ({
  type: AUTH_SIGN_IN_GOOGLE_REQUEST as typeof AUTH_SIGN_IN_GOOGLE_REQUEST,
});

export const signInGoogleSuccess = (user: User) => ({
  type: AUTH_SIGN_IN_GOOGLE_SUCCESS as typeof AUTH_SIGN_IN_GOOGLE_SUCCESS,
  payload: user,
});

export const signInGoogleFailure = (error: string) => ({
  type: AUTH_SIGN_IN_GOOGLE_FAILURE as typeof AUTH_SIGN_IN_GOOGLE_FAILURE,
  payload: error,
});

// Sign Out
export const signOutRequest = () => ({
  type: AUTH_SIGN_OUT_REQUEST as typeof AUTH_SIGN_OUT_REQUEST,
});

export const signOutSuccess = () => ({
  type: AUTH_SIGN_OUT_SUCCESS as typeof AUTH_SIGN_OUT_SUCCESS,
});

export const signOutFailure = (error: string) => ({
  type: AUTH_SIGN_OUT_FAILURE as typeof AUTH_SIGN_OUT_FAILURE,
  payload: error,
});

// Biometric Sign In
export const biometricSignInRequest = () => ({
  type: AUTH_BIOMETRIC_SIGN_IN_REQUEST as typeof AUTH_BIOMETRIC_SIGN_IN_REQUEST,
});

export const biometricSignInSuccess = (user: User) => ({
  type: AUTH_BIOMETRIC_SIGN_IN_SUCCESS as typeof AUTH_BIOMETRIC_SIGN_IN_SUCCESS,
  payload: user,
});

export const biometricSignInFailure = (error: string) => ({
  type: AUTH_BIOMETRIC_SIGN_IN_FAILURE as typeof AUTH_BIOMETRIC_SIGN_IN_FAILURE,
  payload: error,
});

// Clear Error
export const clearAuthError = () => ({
  type: AUTH_CLEAR_ERROR as typeof AUTH_CLEAR_ERROR,
});

export type AuthAction =
  | ReturnType<typeof signInRequest>
  | ReturnType<typeof signInSuccess>
  | ReturnType<typeof signInFailure>
  | ReturnType<typeof signUpRequest>
  | ReturnType<typeof signUpSuccess>
  | ReturnType<typeof signUpFailure>
  | ReturnType<typeof signInGoogleRequest>
  | ReturnType<typeof signInGoogleSuccess>
  | ReturnType<typeof signInGoogleFailure>
  | ReturnType<typeof signOutRequest>
  | ReturnType<typeof signOutSuccess>
  | ReturnType<typeof signOutFailure>
  | ReturnType<typeof biometricSignInRequest>
  | ReturnType<typeof biometricSignInSuccess>
  | ReturnType<typeof biometricSignInFailure>
  | ReturnType<typeof clearAuthError>;
