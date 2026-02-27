// Redux - Auth Saga
import { call, put, takeLatest } from 'redux-saga/effects';
import {
  AUTH_SIGN_IN_REQUEST,
  AUTH_SIGN_UP_REQUEST,
  AUTH_SIGN_IN_GOOGLE_REQUEST,
  AUTH_SIGN_OUT_REQUEST,
  AUTH_BIOMETRIC_SIGN_IN_REQUEST,
} from './types';
import {
  signInSuccess,
  signInFailure,
  signUpSuccess,
  signUpFailure,
  signInGoogleSuccess,
  signInGoogleFailure,
  signOutSuccess,
  signOutFailure,
  biometricSignInSuccess,
  biometricSignInFailure,
  signInRequest,
  signUpRequest,
} from './actions';
import {
  signInWithEmailUseCase,
  signUpWithEmailUseCase,
  signInWithGoogleUseCase,
  signOutUseCase,
} from '@di/container';
import { getCredentials, deleteCredentials } from '@infrastructure/security';
import { setBiometricEnabled, setHasStoredCredentials } from '@infrastructure/storage';
import { User } from '@domain/entities/User';

function* handleSignIn(action: ReturnType<typeof signInRequest>) {
  try {
    const { email, password } = action.payload;
    const user: User = yield call(
      [signInWithEmailUseCase, signInWithEmailUseCase.execute],
      email,
      password,
    );
    yield put(signInSuccess(user));
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Sign in failed';
    yield put(signInFailure(message));
  }
}

function* handleSignUp(action: ReturnType<typeof signUpRequest>) {
  try {
    const { email, password } = action.payload;
    const user: User = yield call(
      [signUpWithEmailUseCase, signUpWithEmailUseCase.execute],
      email,
      password,
    );
    yield put(signUpSuccess(user));
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Sign up failed';
    yield put(signUpFailure(message));
  }
}

function* handleSignInGoogle() {
  try {
    const user: User = yield call([signInWithGoogleUseCase, signInWithGoogleUseCase.execute]);
    yield put(signInGoogleSuccess(user));
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Google sign in failed';
    yield put(signInGoogleFailure(message));
  }
}

function* handleSignOut() {
  try {
    yield call([signOutUseCase, signOutUseCase.execute]);
    // Clean up stored credentials on sign out
    yield call(deleteCredentials);
    setBiometricEnabled(false);
    setHasStoredCredentials(false);
    yield put(signOutSuccess());
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Sign out failed';
    yield put(signOutFailure(message));
  }
}

function* handleBiometricSignIn() {
  try {
    // Triggers biometric prompt (Face ID / Touch ID / Fingerprint)
    const credentials: Awaited<ReturnType<typeof getCredentials>> = yield call(getCredentials);

    if (!credentials) {
      yield put(biometricSignInFailure('Biometric authentication cancelled'));
      return;
    }

    // Use the retrieved credentials to sign in via Firebase
    const user: User = yield call(
      [signInWithEmailUseCase, signInWithEmailUseCase.execute],
      credentials.email,
      credentials.password,
    );
    yield put(biometricSignInSuccess(user));
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Biometric sign in failed';
    yield put(biometricSignInFailure(message));
  }
}

export function* authSaga() {
  yield takeLatest(AUTH_SIGN_IN_REQUEST, handleSignIn);
  yield takeLatest(AUTH_SIGN_UP_REQUEST, handleSignUp);
  yield takeLatest(AUTH_SIGN_IN_GOOGLE_REQUEST, handleSignInGoogle);
  yield takeLatest(AUTH_SIGN_OUT_REQUEST, handleSignOut);
  yield takeLatest(AUTH_BIOMETRIC_SIGN_IN_REQUEST, handleBiometricSignIn);
}
