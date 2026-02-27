// Infrastructure Layer - Firebase Auth Repository Implementation
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { auth } from '@infrastructure/firebase/firebaseConfig';
import { AuthRepository } from '@domain/repositories/AuthRepository';
import { User } from '@domain/entities/User';

export class FirebaseAuthRepository implements AuthRepository {
  async signInWithEmail(email: string, password: string): Promise<User> {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    return this.mapFirebaseUser(credential.user);
  }

  async signUpWithEmail(email: string, password: string): Promise<User> {
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    return this.mapFirebaseUser(credential.user);
  }

  async signInWithGoogle(): Promise<User> {
    // TODO: Implement Google Sign-In with expo-auth-session or @react-native-google-signin
    // For now, this is a placeholder. You need to:
    // 1. Get the Google ID token from the Google Sign-In flow
    // 2. Create a credential with GoogleAuthProvider.credential(idToken)
    // 3. Sign in with that credential
    throw new Error(
      'Google Sign-In requires additional setup. Please configure expo-auth-session or @react-native-google-signin.',
    );
  }

  async signOut(): Promise<void> {
    await firebaseSignOut(auth);
  }

  getCurrentUser(): User | null {
    const firebaseUser = auth.currentUser;
    if (!firebaseUser) return null;
    return this.mapFirebaseUser(firebaseUser);
  }

  private mapFirebaseUser(firebaseUser: {
    uid: string;
    email: string | null;
    displayName: string | null;
    photoURL: string | null;
    providerId: string;
  }): User {
    return {
      uid: firebaseUser.uid,
      email: firebaseUser.email,
      displayName: firebaseUser.displayName,
      photoURL: firebaseUser.photoURL,
      providerId: firebaseUser.providerId,
    };
  }
}
