import { SignInWithEmailUseCase } from '@application/usecases/SignInWithEmailUseCase';
import { SignUpWithEmailUseCase } from '@application/usecases/SignUpWithEmailUseCase';
import { SignOutUseCase } from '@application/usecases/SignOutUseCase';
import { AuthRepository } from '@domain/repositories/AuthRepository';
import { User } from '@domain/entities/User';

const mockUser: User = {
  uid: 'uid-1',
  email: 'test@test.com',
  displayName: 'Test',
  photoURL: null,
  providerId: 'password',
};

const makeAuthRepo = (overrides: Partial<AuthRepository> = {}): AuthRepository => ({
  signInWithEmail: jest.fn().mockResolvedValue(mockUser),
  signUpWithEmail: jest.fn().mockResolvedValue(mockUser),
  signOut: jest.fn().mockResolvedValue(undefined),
  signInWithGoogle: jest.fn().mockResolvedValue(mockUser),
  getCurrentUser: jest.fn().mockResolvedValue(mockUser),
  ...overrides,
});

// ─── SignInWithEmailUseCase ───────────────────────────────────
describe('SignInWithEmailUseCase', () => {
  it('should_returnUser_when_validCredentials', async () => {
    const repo = makeAuthRepo();
    const result = await new SignInWithEmailUseCase(repo).execute('test@test.com', 'pass');
    expect(result).toEqual(mockUser);
  });

  it('should_delegateToRepository_with_correctArgs', async () => {
    const repo = makeAuthRepo();
    await new SignInWithEmailUseCase(repo).execute('a@b.com', 'secret');
    expect(repo.signInWithEmail).toHaveBeenCalledWith('a@b.com', 'secret');
  });

  it('should_propagateError_when_repositoryThrows', async () => {
    const repo = makeAuthRepo({
      signInWithEmail: jest.fn().mockRejectedValue(new Error('wrong password')),
    });
    await expect(new SignInWithEmailUseCase(repo).execute('a@b.com', 'wrong')).rejects.toThrow(
      'wrong password',
    );
  });
});

// ─── SignUpWithEmailUseCase ───────────────────────────────────
describe('SignUpWithEmailUseCase', () => {
  it('should_returnUser_when_signUpSucceeds', async () => {
    const repo = makeAuthRepo();
    const result = await new SignUpWithEmailUseCase(repo).execute('new@user.com', 'pass123');
    expect(result).toEqual(mockUser);
  });

  it('should_delegateToRepository_with_correctArgs', async () => {
    const repo = makeAuthRepo();
    await new SignUpWithEmailUseCase(repo).execute('new@user.com', 'pass123');
    expect(repo.signUpWithEmail).toHaveBeenCalledWith('new@user.com', 'pass123');
  });

  it('should_propagateError_when_emailAlreadyTaken', async () => {
    const repo = makeAuthRepo({
      signUpWithEmail: jest.fn().mockRejectedValue(new Error('email-already-in-use')),
    });
    await expect(new SignUpWithEmailUseCase(repo).execute('taken@t.com', 'pass')).rejects.toThrow(
      'email-already-in-use',
    );
  });
});

// ─── SignOutUseCase ───────────────────────────────────────────
describe('SignOutUseCase', () => {
  it('should_resolveVoid_when_signOutSucceeds', async () => {
    const repo = makeAuthRepo();
    await expect(new SignOutUseCase(repo).execute()).resolves.toBeUndefined();
  });

  it('should_callSignOut_once', async () => {
    const repo = makeAuthRepo();
    await new SignOutUseCase(repo).execute();
    expect(repo.signOut).toHaveBeenCalledTimes(1);
  });

  it('should_propagateError_when_repositoryThrows', async () => {
    const repo = makeAuthRepo({
      signOut: jest.fn().mockRejectedValue(new Error('net err')),
    });
    await expect(new SignOutUseCase(repo).execute()).rejects.toThrow('net err');
  });
});
