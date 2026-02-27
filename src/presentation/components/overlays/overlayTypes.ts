// Overlay — Shared Types
import type { Ionicons } from '@expo/vector-icons';

// ─── Loading ────────────────────────────────────────────

export interface LoadingOptions {
  message?: string;
}

// ─── Confirm ────────────────────────────────────────────

export interface ConfirmOptions {
  title: string;
  message?: string;
  cancelText?: string;
  okText?: string;
  /** Icon at top of dialog */
  icon?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  /** Destructive action — OK button shows red */
  destructive?: boolean;
  onCancel?: () => void;
  onOk?: () => void;
}

// ─── Error ──────────────────────────────────────────────

export interface ErrorOptions {
  title?: string;
  message: string;
  buttonText?: string;
  onDismiss?: () => void;
}

// ─── Queue ──────────────────────────────────────────────

export type OverlayType = 'loading' | 'confirm' | 'error';

export interface OverlayEntry {
  type: OverlayType;
  id: number;
  options: LoadingOptions | ConfirmOptions | ErrorOptions;
}

// ─── Context ────────────────────────────────────────────

export interface OverlayContextValue {
  showLoading: (options?: LoadingOptions) => void;
  hideLoading: () => void;
  showConfirm: (options: ConfirmOptions) => void;
  hideConfirm: () => void;
  showError: (options: ErrorOptions) => void;
  hideError: () => void;
}
