// Dependency Injection Container
import { FirebaseAuthRepository } from '@infrastructure/repositories/FirebaseAuthRepository';
import { PokeAPIRepository } from '@infrastructure/repositories/PokeAPIRepository';
import { SignInWithEmailUseCase } from '@application/usecases/SignInWithEmailUseCase';
import { SignUpWithEmailUseCase } from '@application/usecases/SignUpWithEmailUseCase';
import { SignInWithGoogleUseCase } from '@application/usecases/SignInWithGoogleUseCase';
import { SignOutUseCase } from '@application/usecases/SignOutUseCase';

// Repositories
const authRepository = new FirebaseAuthRepository();
export const pokemonRepository = new PokeAPIRepository();

// Use Cases
export const signInWithEmailUseCase = new SignInWithEmailUseCase(authRepository);
export const signUpWithEmailUseCase = new SignUpWithEmailUseCase(authRepository);
export const signInWithGoogleUseCase = new SignInWithGoogleUseCase(authRepository);
export const signOutUseCase = new SignOutUseCase(authRepository);
