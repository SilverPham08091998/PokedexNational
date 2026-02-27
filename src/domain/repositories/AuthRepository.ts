// Domain Layer - Auth Repository Interface
import { User } from '@domain/entities/User';

export interface AuthRepository {
  signInWithEmail(email: string, password: string): Promise<User>;
  signUpWithEmail(email: string, password: string): Promise<User>;
  signInWithGoogle(): Promise<User>;
  signOut(): Promise<void>;
  getCurrentUser(): User | null;
}
