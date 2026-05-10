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
} from '@redux/auth/types';
import {
  signInRequest,
  signInSuccess,
  signInFailure,
  signUpRequest,
  signUpSuccess,
  signUpFailure,
  signInGoogleRequest,
  signInGoogleSuccess,
  signInGoogleFailure,
  signOutRequest,
  signOutSuccess,
  signOutFailure,
  biometricSignInRequest,
  biometricSignInSuccess,
  biometricSignInFailure,
  clearAuthError,
} from '@redux/auth/actions';
import { User } from '@domain/entities/User';

const user: User = {
  uid: '1',
  email: 'a@b.com',
  displayName: 'A',
  photoURL: null,
  providerId: 'password',
};

describe('authActions', () => {
  it('signInRequest should carry email and password', () => {
    const a = signInRequest('a@b.com', 'secret');
    expect(a.type).toBe(AUTH_SIGN_IN_REQUEST);
    expect(a.payload).toEqual({ email: 'a@b.com', password: 'secret' });
  });

  it('signInSuccess should carry user', () => {
    const a = signInSuccess(user);
    expect(a.type).toBe(AUTH_SIGN_IN_SUCCESS);
    expect(a.payload).toEqual(user);
  });

  it('signInFailure should carry error', () => {
    const a = signInFailure('bad creds');
    expect(a.type).toBe(AUTH_SIGN_IN_FAILURE);
    expect(a.payload).toBe('bad creds');
  });

  it('signUpRequest should carry email and password', () => {
    const a = signUpRequest('b@c.com', '123456');
    expect(a.type).toBe(AUTH_SIGN_UP_REQUEST);
    expect(a.payload).toEqual({ email: 'b@c.com', password: '123456' });
  });

  it('signUpSuccess should carry user', () => {
    expect(signUpSuccess(user).type).toBe(AUTH_SIGN_UP_SUCCESS);
  });

  it('signUpFailure should carry error', () => {
    expect(signUpFailure('taken').payload).toBe('taken');
  });

  it('signInGoogleRequest should have correct type', () => {
    expect(signInGoogleRequest().type).toBe(AUTH_SIGN_IN_GOOGLE_REQUEST);
  });

  it('signInGoogleSuccess should carry user', () => {
    expect(signInGoogleSuccess(user).type).toBe(AUTH_SIGN_IN_GOOGLE_SUCCESS);
  });

  it('signInGoogleFailure should carry error', () => {
    expect(signInGoogleFailure('g err').payload).toBe('g err');
  });

  it('signOutRequest should have correct type', () => {
    expect(signOutRequest().type).toBe(AUTH_SIGN_OUT_REQUEST);
  });

  it('signOutSuccess should have correct type', () => {
    expect(signOutSuccess().type).toBe(AUTH_SIGN_OUT_SUCCESS);
  });

  it('signOutFailure should carry error', () => {
    expect(signOutFailure('net').payload).toBe('net');
  });

  it('biometricSignInRequest should have correct type', () => {
    expect(biometricSignInRequest().type).toBe(AUTH_BIOMETRIC_SIGN_IN_REQUEST);
  });

  it('biometricSignInSuccess should carry user', () => {
    expect(biometricSignInSuccess(user).type).toBe(AUTH_BIOMETRIC_SIGN_IN_SUCCESS);
  });

  it('biometricSignInFailure should carry error', () => {
    expect(biometricSignInFailure('bio err').type).toBe(AUTH_BIOMETRIC_SIGN_IN_FAILURE);
  });

  it('clearAuthError should have correct type', () => {
    expect(clearAuthError().type).toBe(AUTH_CLEAR_ERROR);
  });
});
