// Application Layer - Sign Up Use Case
import { User } from '@domain/entities/User';
import { AuthRepository } from '@domain/repositories/AuthRepository';

export class SignUpWithEmailUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(email: string, password: string): Promise<User> {
    return this.authRepository.signUpWithEmail(email, password);
  }
}
