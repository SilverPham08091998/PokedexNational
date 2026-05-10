// Dependency Injection Container
// import { FirebaseAuthRepository } from '@infrastructure/repositories/FirebaseAuthRepository';
import { MockAuthRepository } from '@infrastructure/repositories/MockAuthRepository';
import { PokeAPIRepository } from '@infrastructure/repositories/PokeAPIRepository';
import { PokeAPIGameDataRepository } from '@infrastructure/repositories/PokeAPIGameDataRepository';
import { SignInWithEmailUseCase } from '@application/usecases/SignInWithEmailUseCase';
import { SignUpWithEmailUseCase } from '@application/usecases/SignUpWithEmailUseCase';
import { SignInWithGoogleUseCase } from '@application/usecases/SignInWithGoogleUseCase';
import { SignOutUseCase } from '@application/usecases/SignOutUseCase';
import { GetPokemonListUseCase } from '@application/usecases/GetPokemonListUseCase';
import { GetPokemonDetailUseCase } from '@application/usecases/GetPokemonDetailUseCase';
import { SearchPokemonUseCase } from '@application/usecases/SearchPokemonUseCase';
import { GetAllItemsUseCase } from '@application/usecases/GetAllItemsUseCase';
import { GetAllMachinesUseCase } from '@application/usecases/GetAllMachinesUseCase';
import { GetAllVersionsUseCase } from '@application/usecases/GetAllVersionsUseCase';
import { GetAllVersionGroupsUseCase } from '@application/usecases/GetAllVersionGroupsUseCase';

// Repositories
// To switch back to Firebase: replace MockAuthRepository with FirebaseAuthRepository
const authRepository = new MockAuthRepository();
const pokemonRepository = new PokeAPIRepository();
const gameDataRepository = new PokeAPIGameDataRepository();

// Auth Use Cases
export const signInWithEmailUseCase = new SignInWithEmailUseCase(authRepository);
export const signUpWithEmailUseCase = new SignUpWithEmailUseCase(authRepository);
export const signInWithGoogleUseCase = new SignInWithGoogleUseCase(authRepository);
export const signOutUseCase = new SignOutUseCase(authRepository);

// Pokemon Use Cases
export const getPokemonListUseCase = new GetPokemonListUseCase(pokemonRepository);
export const getPokemonDetailUseCase = new GetPokemonDetailUseCase(pokemonRepository);
export const searchPokemonUseCase = new SearchPokemonUseCase(pokemonRepository);

// Game Data Use Cases
export const getAllItemsUseCase = new GetAllItemsUseCase(gameDataRepository);
export const getAllMachinesUseCase = new GetAllMachinesUseCase(gameDataRepository);
export const getAllVersionsUseCase = new GetAllVersionsUseCase(gameDataRepository);
export const getAllVersionGroupsUseCase = new GetAllVersionGroupsUseCase(gameDataRepository);
