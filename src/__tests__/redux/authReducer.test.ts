import { authReducer, AuthState } from '@redux/auth/reducer';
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

const base: AuthState = { user: null, isLoading: false, error: null, isAuthenticated: false };

const mockUser: User = {
  uid: 'uid-1',
  email: 'test@mail.com',
  displayName: 'Tester',
  photoURL: null,
  providerId: 'password',
};

describe('authReducer', () => {
  it('should_returnInitialState_when_unknownAction', () => {
    expect(authReducer(undefined, { type: '@@INIT' } as any)).toEqual(base);
  });

  // ─── request actions → loading ────────────────────────────────
  const requestActions = [
    signInRequest('a@b.com', 'pass'),
    signUpRequest('a@b.com', 'pass'),
    signInGoogleRequest(),
    signOutRequest(),
    biometricSignInRequest(),
  ];

  requestActions.forEach((action) => {
    it(`should_setLoading_when_${action.type}`, () => {
      const s = authReducer(base, action);
      expect(s.isLoading).toBe(true);
      expect(s.error).toBeNull();
    });
  });

  // ─── success actions → authenticated ─────────────────────────
  const successCases: [string, any][] = [
    ['signInSuccess', signInSuccess(mockUser)],
    ['signUpSuccess', signUpSuccess(mockUser)],
    ['signInGoogleSuccess', signInGoogleSuccess(mockUser)],
    ['biometricSignInSuccess', biometricSignInSuccess(mockUser)],
  ];

  successCases.forEach(([label, action]) => {
    it(`should_authenticate_when_${label}`, () => {
      const s = authReducer({ ...base, isLoading: true }, action);
      expect(s.isLoading).toBe(false);
      expect(s.isAuthenticated).toBe(true);
      expect(s.user).toEqual(mockUser);
      expect(s.error).toBeNull();
    });
  });

  // ─── failure actions → error ──────────────────────────────────
  const failureCases: [string, any][] = [
    ['signInFailure', signInFailure('bad creds')],
    ['signUpFailure', signUpFailure('email taken')],
    ['signInGoogleFailure', signInGoogleFailure('google err')],
    ['signOutFailure', signOutFailure('sign out err')],
    ['biometricFailure', biometricSignInFailure('bio err')],
  ];

  failureCases.forEach(([label, action]) => {
    it(`should_setError_when_${label}`, () => {
      const s = authReducer({ ...base, isLoading: true }, action);
      expect(s.isLoading).toBe(false);
      expect(s.error).toBeTruthy();
    });
  });

  // ─── signOut success → reset ──────────────────────────────────
  it('should_resetState_when_signOutSuccess', () => {
    const loggedIn = { user: mockUser, isLoading: false, error: null, isAuthenticated: true };
    const s = authReducer(loggedIn, signOutSuccess());
    expect(s).toEqual(base);
  });

  // ─── clearError ───────────────────────────────────────────────
  it('should_clearError_when_clearAuthError', () => {
    const s = authReducer({ ...base, error: 'some error' }, clearAuthError());
    expect(s.error).toBeNull();
  });

  it('should_keepUser_when_clearAuthError', () => {
    const s = authReducer({ ...base, user: mockUser, error: 'err' }, clearAuthError());
    expect(s.user).toEqual(mockUser);
  });
});
