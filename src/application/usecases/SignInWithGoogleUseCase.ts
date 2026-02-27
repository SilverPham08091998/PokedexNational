// Application Layer - Sign In With Google Use Case
import { User } from '@domain/entities/User';
import { AuthRepository } from '@domain/repositories/AuthRepository';

export class SignInWithGoogleUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(): Promise<User> {
    return this.authRepository.signInWithGoogle();
  }
}
