// Hook - useBiometricAuth
// Provides biometric authentication state and actions for UI components.

import { useState, useEffect, useCallback } from 'react';
import {
  getSupportedBiometryType,
  getBiometryLabel,
  getBiometryIcon,
  getCredentials,
  saveCredentials,
  deleteCredentials,
  hasCredentials,
} from '@infrastructure/security';
import type { BiometryType, StoredCredentials } from '@infrastructure/security';
import {
  isBiometricEnabled,
  setBiometricEnabled,
  setHasStoredCredentials,
  getLastEmail,
} from '@infrastructure/storage';

interface UseBiometricAuthReturn {
  /** The biometry type supported by the device (null if none) */
  biometryType: BiometryType;
  /** Human-readable label (e.g. "Face ID", "Fingerprint") */
  biometryLabel: string;
  /** Ionicons icon name for the biometry type */
  biometryIcon: string;
  /** Whether the device supports any biometric authentication */
  isAvailable: boolean;
  /** Whether the user has enabled biometric login in settings */
  isEnabled: boolean;
  /** Whether credentials are stored in keychain */
  hasCredentialsStored: boolean;
  /** Whether we're currently loading biometric state */
  isLoading: boolean;
  /** Last signed-in email (for display) */
  lastEmail: string | undefined;
  /** Trigger biometric auth and retrieve credentials */
  authenticate: () => Promise<StoredCredentials | null>;
  /** Save credentials to keychain + enable biometric login */
  enableBiometric: (email: string, password: string) => Promise<boolean>;
  /** Disable biometric login and delete stored credentials */
  disableBiometric: () => Promise<void>;
  /** Refresh biometric state (e.g. after app resume) */
  refresh: () => Promise<void>;
}

export const useBiometricAuth = (): UseBiometricAuthReturn => {
  const [biometryType, setBiometryType] = useState<BiometryType>(null);
  const [isEnabled, setIsEnabled] = useState(false);
  const [hasCredentialsStored, setHasCredentialsStored] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // ─── Initialize ──────────────────────────────────────
  const refresh = useCallback(async () => {
    try {
      setIsLoading(true);
      const [type, stored] = await Promise.all([getSupportedBiometryType(), hasCredentials()]);
      setBiometryType(type);
      setHasCredentialsStored(stored);
      setIsEnabled(isBiometricEnabled());
    } catch {
      setBiometryType(null);
      setHasCredentialsStored(false);
      setIsEnabled(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // ─── Derived values ──────────────────────────────────
  const biometryLabel = getBiometryLabel(biometryType);
  const biometryIcon = getBiometryIcon(biometryType);
  const isAvailable = biometryType !== null;
  const lastEmail = getLastEmail();

  // ─── Authenticate with biometric ─────────────────────
  const authenticate = useCallback(async (): Promise<StoredCredentials | null> => {
    if (!isAvailable || !isEnabled || !hasCredentialsStored) {
      return null;
    }

    try {
      const credentials = await getCredentials();
      return credentials;
    } catch {
      return null;
    }
  }, [isAvailable, isEnabled, hasCredentialsStored]);

  // ─── Enable biometric login ──────────────────────────
  const enableBiometric = useCallback(
    async (email: string, password: string): Promise<boolean> => {
      if (!isAvailable) return false;

      try {
        const saved = await saveCredentials(email, password);
        if (saved) {
          setBiometricEnabled(true);
          setHasStoredCredentials(true);
          setIsEnabled(true);
          setHasCredentialsStored(true);
          return true;
        }
        return false;
      } catch {
        return false;
      }
    },
    [isAvailable],
  );

  // ─── Disable biometric login ─────────────────────────
  const disableBiometric = useCallback(async (): Promise<void> => {
    try {
      await deleteCredentials();
      setBiometricEnabled(false);
      setHasStoredCredentials(false);
      setIsEnabled(false);
      setHasCredentialsStored(false);
    } catch {
      // Silently fail — credentials may already be deleted
    }
  }, []);

  return {
    biometryType,
    biometryLabel,
    biometryIcon,
    isAvailable,
    isEnabled,
    hasCredentialsStored,
    isLoading,
    lastEmail,
    authenticate,
    enableBiometric,
    disableBiometric,
    refresh,
  };
};
