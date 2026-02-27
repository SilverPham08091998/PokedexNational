// Application Layer - Sign In Use Case
import { User } from '@domain/entities/User';
import { AuthRepository } from '@domain/repositories/AuthRepository';

export class SignInWithEmailUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(email: string, password: string): Promise<User> {
    return this.authRepository.signInWithEmail(email, password);
  }
}
