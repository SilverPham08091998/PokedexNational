// Infrastructure - MMKV Storage Service
// Fast, encrypted key-value storage for app preferences and flags.
// Uses react-native-mmkv for sub-millisecond read/write.

import { MMKV } from 'react-native-mmkv';

// ─── Singleton Instance ────────────────────────────────────────
const mmkv = new MMKV({ id: 'pokedex-app-storage' });

// ─── Storage Keys ──────────────────────────────────────────────
export const StorageKeys = {
  /** Whether the user has completed onboarding */
  ONBOARDING_COMPLETED: 'onboarding_completed',
  /** Whether the user has seen the Welcome screen (skip / create account / have account) */
  WELCOME_COMPLETED: 'welcome_completed',
  /** Whether biometric authentication is enabled */
  BIOMETRIC_ENABLED: 'biometric_enabled',
  /** Whether the user has stored credentials in keychain */
  HAS_STORED_CREDENTIALS: 'has_stored_credentials',
  /** The user's preferred language */
  PREFERRED_LANGUAGE: 'preferred_language',
  /** Last signed-in email (for display, NOT sensitive) */
  LAST_EMAIL: 'last_email',
} as const;

// ─── Typed Getters / Setters ───────────────────────────────────

/** Get a boolean value from storage */
export const getBoolean = (key: string): boolean => {
  return mmkv.getBoolean(key) ?? false;
};

/** Set a boolean value in storage */
export const setBoolean = (key: string, value: boolean): void => {
  mmkv.set(key, value);
};

/** Get a string value from storage */
export const getString = (key: string): string | undefined => {
  return mmkv.getString(key);
};

/** Set a string value in storage */
export const setString = (key: string, value: string): void => {
  mmkv.set(key, value);
};

/** Delete a specific key from storage */
export const deleteKey = (key: string): void => {
  mmkv.remove(key);
};

/** Clear all storage (e.g. on sign-out) */
export const clearAll = (): void => {
  mmkv.clearAll();
};

// ─── Convenience Methods ──────────────────────────────────────

/** Check if onboarding has been completed */
export const isOnboardingCompleted = (): boolean => getBoolean(StorageKeys.ONBOARDING_COMPLETED);

/** Mark onboarding as completed */
export const setOnboardingCompleted = (completed: boolean): void =>
  setBoolean(StorageKeys.ONBOARDING_COMPLETED, completed);

/** Check if the user has seen the Welcome screen */
export const isWelcomeCompleted = (): boolean => getBoolean(StorageKeys.WELCOME_COMPLETED);

/** Mark Welcome screen as seen */
export const setWelcomeCompleted = (completed: boolean): void =>
  setBoolean(StorageKeys.WELCOME_COMPLETED, completed);

/** Check if biometric login is enabled */
export const isBiometricEnabled = (): boolean => getBoolean(StorageKeys.BIOMETRIC_ENABLED);

/** Enable or disable biometric login */
export const setBiometricEnabled = (enabled: boolean): void =>
  setBoolean(StorageKeys.BIOMETRIC_ENABLED, enabled);

/** Check if credentials are stored in keychain */
export const hasStoredCredentials = (): boolean => getBoolean(StorageKeys.HAS_STORED_CREDENTIALS);

/** Mark whether credentials are stored in keychain */
export const setHasStoredCredentials = (stored: boolean): void =>
  setBoolean(StorageKeys.HAS_STORED_CREDENTIALS, stored);

/** Get last signed-in email (for display purposes only) */
export const getLastEmail = (): string | undefined => getString(StorageKeys.LAST_EMAIL);

/** Store last signed-in email */
export const setLastEmail = (email: string): void => setString(StorageKeys.LAST_EMAIL, email);

// ─── Export raw instance for advanced usage ───────────────────
export { mmkv };
