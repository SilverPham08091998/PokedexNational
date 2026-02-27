// Overlay — Static Refs for Non-React Usage
// Allows calling GlobalLoading.show() / GlobalError.show() from any .ts file.
import type { LoadingOptions, ConfirmOptions, ErrorOptions } from './overlayTypes';

// ─── Internal Refs (set by GlobalOverlayProvider) ───────

let _showLoading: ((opts?: LoadingOptions) => void) | null = null;
let _hideLoading: (() => void) | null = null;
let _showConfirm: ((opts: ConfirmOptions) => void) | null = null;
let _hideConfirm: (() => void) | null = null;
let _showError: ((opts: ErrorOptions) => void) | null = null;
let _hideError: (() => void) | null = null;

// ─── Registration (called by Provider mount/unmount) ────

export const registerOverlayRefs = (refs: {
  showLoading: (opts?: LoadingOptions) => void;
  hideLoading: () => void;
  showConfirm: (opts: ConfirmOptions) => void;
  hideConfirm: () => void;
  showError: (opts: ErrorOptions) => void;
  hideError: () => void;
}) => {
  _showLoading = refs.showLoading;
  _hideLoading = refs.hideLoading;
  _showConfirm = refs.showConfirm;
  _hideConfirm = refs.hideConfirm;
  _showError = refs.showError;
  _hideError = refs.hideError;
};

export const unregisterOverlayRefs = () => {
  _showLoading = null;
  _hideLoading = null;
  _showConfirm = null;
  _hideConfirm = null;
  _showError = null;
  _hideError = null;
};

// ─── Public API ─────────────────────────────────────────

/** Call from any .ts file: GlobalLoading.show() / .hide() */
export const GlobalLoading = {
  show: (options?: LoadingOptions) => _showLoading?.(options),
  hide: () => _hideLoading?.(),
};

/** Call from any .ts file: GlobalConfirm.show({ ... }) / .hide() */
export const GlobalConfirm = {
  show: (options: ConfirmOptions) => _showConfirm?.(options),
  hide: () => _hideConfirm?.(),
};

/** Call from any .ts file: GlobalError.show({ message }) / .hide() */
export const GlobalError = {
  show: (options: ErrorOptions) => _showError?.(options),
  hide: () => _hideError?.(),
};
