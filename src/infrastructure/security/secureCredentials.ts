// Infrastructure - Secure Credentials Service
// Handles storing/retrieving user credentials in OS keychain
// with biometric authentication (Face ID / Touch ID / Fingerprint).

import * as Keychain from 'react-native-keychain';
import { Platform } from 'react-native';

// ─── Constants ─────────────────────────────────────────────────
const SERVICE_NAME = 'com.pokedexnational.auth';

// ─── Types ─────────────────────────────────────────────────────
export type BiometryType = Keychain.BIOMETRY_TYPE | null;

export interface StoredCredentials {
  email: string;
  password: string;
}

// ─── Biometric Support ─────────────────────────────────────────

/**
 * Check what type of biometric authentication the device supports.
 * Returns null if no biometric is available.
 */
export const getSupportedBiometryType = async (): Promise<BiometryType> => {
  try {
    const type = await Keychain.getSupportedBiometryType();
    return type;
  } catch {
    return null;
  }
};

/**
 * Get a human-readable label for the biometry type.
 */
export const getBiometryLabel = (type: BiometryType): string => {
  if (!type) return '';

  switch (type) {
    case Keychain.BIOMETRY_TYPE.FACE_ID:
      return 'Face ID';
    case Keychain.BIOMETRY_TYPE.TOUCH_ID:
      return 'Touch ID';
    case Keychain.BIOMETRY_TYPE.FINGERPRINT:
      return 'Fingerprint';
    case Keychain.BIOMETRY_TYPE.FACE:
      return 'Face Recognition';
    case Keychain.BIOMETRY_TYPE.IRIS:
      return 'Iris Recognition';
    case Keychain.BIOMETRY_TYPE.OPTIC_ID:
      return 'Optic ID';
    default:
      return 'Biometric';
  }
};

/**
 * Get the icon name (Ionicons) for the biometry type.
 */
export const getBiometryIcon = (type: BiometryType): string => {
  if (!type) return 'finger-print';

  switch (type) {
    case Keychain.BIOMETRY_TYPE.FACE_ID:
    case Keychain.BIOMETRY_TYPE.FACE:
    case Keychain.BIOMETRY_TYPE.OPTIC_ID:
      return 'scan-outline';
    case Keychain.BIOMETRY_TYPE.TOUCH_ID:
    case Keychain.BIOMETRY_TYPE.FINGERPRINT:
    default:
      return 'finger-print';
  }
};

// ─── Credential Storage ─────────────────────────────────────────

/**
 * Save user credentials to the device keychain with biometric protection.
 * Credentials are encrypted and can only be retrieved with biometric auth.
 */
export const saveCredentials = async (email: string, password: string): Promise<boolean> => {
  try {
    const result = await Keychain.setGenericPassword(email, password, {
      service: SERVICE_NAME,
      accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY_OR_DEVICE_PASSCODE,
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
      authenticationPrompt: {
        title: 'Save credentials',
        subtitle: Platform.OS === 'android' ? 'Securely store your login' : undefined,
        cancel: 'Cancel',
      },
    });
    return result !== false;
  } catch {
    return false;
  }
};

/**
 * Retrieve stored credentials from keychain using biometric authentication.
 * The user will be prompted with Face ID / Touch ID / Fingerprint.
 */
export const getCredentials = async (): Promise<StoredCredentials | null> => {
  try {
    const credentials = await Keychain.getGenericPassword({
      service: SERVICE_NAME,
      accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY_OR_DEVICE_PASSCODE,
      authenticationPrompt: {
        title: 'Sign in',
        subtitle: Platform.OS === 'android' ? 'Authenticate to access your account' : undefined,
        cancel: 'Cancel',
      },
    });

    if (credentials) {
      return {
        email: credentials.username,
        password: credentials.password,
      };
    }

    return null;
  } catch {
    return null;
  }
};

/**
 * Check if credentials are stored in keychain (without triggering biometric prompt).
 */
export const hasCredentials = async (): Promise<boolean> => {
  try {
    return await Keychain.hasGenericPassword({ service: SERVICE_NAME });
  } catch {
    return false;
  }
};

/**
 * Delete stored credentials from keychain.
 * Called on sign-out or when user disables biometric login.
 */
export const deleteCredentials = async (): Promise<boolean> => {
  try {
    return await Keychain.resetGenericPassword({ service: SERVICE_NAME });
  } catch {
    return false;
  }
};
