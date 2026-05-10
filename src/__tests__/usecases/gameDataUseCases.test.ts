import { GetAllItemsUseCase } from '@application/usecases/GetAllItemsUseCase';
import { GetAllMachinesUseCase } from '@application/usecases/GetAllMachinesUseCase';
import { GetAllVersionsUseCase } from '@application/usecases/GetAllVersionsUseCase';
import { GetAllVersionGroupsUseCase } from '@application/usecases/GetAllVersionGroupsUseCase';
import { SignInWithGoogleUseCase } from '@application/usecases/SignInWithGoogleUseCase';
import { GameDataRepository } from '@domain/repositories/GameDataRepository';
import { AuthRepository } from '@domain/repositories/AuthRepository';
import { GameItem, Machine, GameVersion, GameVersionGroup } from '@domain/entities/GameData';
import { User } from '@domain/entities/User';

const item: GameItem = { id: 1, name: 'poke-ball', imageUrl: '', effect: '' };
const machine: Machine = {
  id: 1,
  itemName: 'tm01',
  moveId: 1,
  moveName: 'cut',
  versionGroup: 'red-blue',
};
const version: GameVersion = { id: 1, name: 'red', versionGroupName: 'red-blue' };
const group: GameVersionGroup = {
  id: 1,
  name: 'red-blue',
  versions: ['red'],
  generationName: 'generation-i',
};
const user: User = {
  uid: '1',
  email: 'g@g.com',
  displayName: 'G',
  photoURL: null,
  providerId: 'google.com',
};

const makeGameRepo = (overrides: Partial<GameDataRepository> = {}): GameDataRepository => ({
  getAllItems: jest.fn().mockResolvedValue([item]),
  getAllMachines: jest.fn().mockResolvedValue([machine]),
  getAllVersions: jest.fn().mockResolvedValue([version]),
  getAllVersionGroups: jest.fn().mockResolvedValue([group]),
  ...overrides,
});

const makeAuthRepo = (overrides: Partial<AuthRepository> = {}): AuthRepository => ({
  signInWithEmail: jest.fn(),
  signUpWithEmail: jest.fn(),
  signOut: jest.fn(),
  signInWithGoogle: jest.fn().mockResolvedValue(user),
  getCurrentUser: jest.fn(),
  ...overrides,
});

// ─── GetAllItemsUseCase ───────────────────────────────────────
describe('GetAllItemsUseCase', () => {
  it('should_returnItems_when_executed', async () => {
    const repo = makeGameRepo();
    const result = await new GetAllItemsUseCase(repo).execute();
    expect(result).toEqual([item]);
    expect(repo.getAllItems).toHaveBeenCalledTimes(1);
  });

  it('should_propagateError_when_repositoryThrows', async () => {
    const repo = makeGameRepo({ getAllItems: jest.fn().mockRejectedValue(new Error('net')) });
    await expect(new GetAllItemsUseCase(repo).execute()).rejects.toThrow('net');
  });
});

// ─── GetAllMachinesUseCase ────────────────────────────────────
describe('GetAllMachinesUseCase', () => {
  it('should_returnMachines_when_executed', async () => {
    const repo = makeGameRepo();
    const result = await new GetAllMachinesUseCase(repo).execute();
    expect(result).toEqual([machine]);
    expect(repo.getAllMachines).toHaveBeenCalledTimes(1);
  });

  it('should_propagateError_when_repositoryThrows', async () => {
    const repo = makeGameRepo({ getAllMachines: jest.fn().mockRejectedValue(new Error('net')) });
    await expect(new GetAllMachinesUseCase(repo).execute()).rejects.toThrow('net');
  });
});

// ─── GetAllVersionsUseCase ────────────────────────────────────
describe('GetAllVersionsUseCase', () => {
  it('should_returnVersions_when_executed', async () => {
    const repo = makeGameRepo();
    const result = await new GetAllVersionsUseCase(repo).execute();
    expect(result).toEqual([version]);
    expect(repo.getAllVersions).toHaveBeenCalledTimes(1);
  });

  it('should_propagateError_when_repositoryThrows', async () => {
    const repo = makeGameRepo({ getAllVersions: jest.fn().mockRejectedValue(new Error('net')) });
    await expect(new GetAllVersionsUseCase(repo).execute()).rejects.toThrow('net');
  });
});

// ─── GetAllVersionGroupsUseCase ───────────────────────────────
describe('GetAllVersionGroupsUseCase', () => {
  it('should_returnVersionGroups_when_executed', async () => {
    const repo = makeGameRepo();
    const result = await new GetAllVersionGroupsUseCase(repo).execute();
    expect(result).toEqual([group]);
    expect(repo.getAllVersionGroups).toHaveBeenCalledTimes(1);
  });

  it('should_propagateError_when_repositoryThrows', async () => {
    const repo = makeGameRepo({
      getAllVersionGroups: jest.fn().mockRejectedValue(new Error('net')),
    });
    await expect(new GetAllVersionGroupsUseCase(repo).execute()).rejects.toThrow('net');
  });
});

// ─── SignInWithGoogleUseCase ──────────────────────────────────
describe('SignInWithGoogleUseCase', () => {
  it('should_returnUser_when_googleSignInSucceeds', async () => {
    const repo = makeAuthRepo();
    const result = await new SignInWithGoogleUseCase(repo).execute();
    expect(result).toEqual(user);
  });

  it('should_callSignInWithGoogle_once', async () => {
    const repo = makeAuthRepo();
    await new SignInWithGoogleUseCase(repo).execute();
    expect(repo.signInWithGoogle).toHaveBeenCalledTimes(1);
  });

  it('should_propagateError_when_repositoryThrows', async () => {
    const repo = makeAuthRepo({
      signInWithGoogle: jest.fn().mockRejectedValue(new Error('google-error')),
    });
    await expect(new SignInWithGoogleUseCase(repo).execute()).rejects.toThrow('google-error');
  });
});
