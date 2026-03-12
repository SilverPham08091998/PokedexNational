// Infrastructure Layer - Mock Auth Repository (for development / testing)
import { AuthRepository } from '@domain/repositories/AuthRepository';
import { User } from '@domain/entities/User';

const MOCK_DELAY = 800; // simulate network latency (ms)

const MOCK_USERS: Record<string, { password: string; user: User }> = {
  'test@pokemon.com': {
    password: '123456',
    user: {
      uid: 'mock-uid-001',
      email: 'test@pokemon.com',
      displayName: 'Ash Ketchum',
      photoURL: null,
      providerId: 'mock',
    },
  },
  'trainer@pokemon.com': {
    password: '123456',
    user: {
      uid: 'mock-uid-002',
      email: 'trainer@pokemon.com',
      displayName: 'Misty Waterflower',
      photoURL: null,
      providerId: 'mock',
    },
  },
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let currentUser: User | null = null;

export class MockAuthRepository implements AuthRepository {
  async signInWithEmail(email: string, password: string): Promise<User> {
    await delay(MOCK_DELAY);

    const entry = MOCK_USERS[email.toLowerCase()];

    if (!entry) {
      // If email not in mock list, accept any email/password and create a user on the fly
      const user: User = {
        uid: `mock-uid-${Date.now()}`,
        email,
        displayName: email.split('@')[0],
        photoURL: null,
        providerId: 'mock',
      };
      currentUser = user;
      return user;
    }

    if (entry.password !== password) {
      throw new Error('Invalid email or password');
    }

    currentUser = entry.user;
    return entry.user;
  }

  async signUpWithEmail(email: string, _password: string): Promise<User> {
    await delay(MOCK_DELAY);

    const user: User = {
      uid: `mock-uid-${Date.now()}`,
      email,
      displayName: email.split('@')[0],
      photoURL: null,
      providerId: 'mock',
    };
    currentUser = user;
    return user;
  }

  async signInWithGoogle(): Promise<User> {
    await delay(MOCK_DELAY);

    const user: User = {
      uid: 'mock-uid-google',
      email: 'google@pokemon.com',
      displayName: 'Brock Harrison',
      photoURL: null,
      providerId: 'google.com',
    };
    currentUser = user;
    return user;
  }

  async signOut(): Promise<void> {
    await delay(300);
    currentUser = null;
  }

  getCurrentUser(): User | null {
    return currentUser;
  }
}
