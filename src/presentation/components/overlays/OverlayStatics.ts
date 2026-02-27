// Overlay — Static Refs for Non-React Usage
// GlobalLoading uses modal overlay (blocks interaction).
// GlobalConfirm / GlobalError use BottomSheetManager (native sheet UX).
import React from 'react';
import type { LoadingOptions, ConfirmOptions, ErrorOptions } from './overlayTypes';
import { BottomSheetManager } from '../BottomSheetManager';
import ConfirmSheet from './ConfirmSheet';
import ErrorSheet from './ErrorSheet';

// ─── Internal Refs (set by GlobalOverlayProvider) ───────
// Only loading uses the overlay provider now.

let _showLoading: ((opts?: LoadingOptions) => void) | null = null;
let _hideLoading: (() => void) | null = null;

// ─── Registration (called by Provider mount/unmount) ────

export const registerOverlayRefs = (refs: {
  showLoading: (opts?: LoadingOptions) => void;
  hideLoading: () => void;
}) => {
  _showLoading = refs.showLoading;
  _hideLoading = refs.hideLoading;
};

export const unregisterOverlayRefs = () => {
  _showLoading = null;
  _hideLoading = null;
};

// ─── Public API ─────────────────────────────────────────

/** Call from any .ts file: GlobalLoading.show() / .hide() */
export const GlobalLoading = {
  show: (options?: LoadingOptions) => _showLoading?.(options),
  hide: () => _hideLoading?.(),
};

/** Call from any .ts file: GlobalConfirm.show({ ... }) / .hide() */
export const GlobalConfirm = {
  show: (options: ConfirmOptions) => {
    const dismiss = (callback?: () => void) => {
      BottomSheetManager.hide();
      callback?.();
    };
    BottomSheetManager.show({
      key: 'global-confirm',
      content: React.createElement(ConfirmSheet, { options, onDismiss: dismiss }),
      maxHeightRatio: 0.45,
      dismissOnBackdrop: true,
      onDismiss: () => options.onCancel?.(),
    });
  },
  hide: () => BottomSheetManager.hide(),
};

/** Call from any .ts file: GlobalError.show({ message }) / .hide() */
export const GlobalError = {
  show: (options: ErrorOptions) => {
    const dismiss = (callback?: () => void) => {
      BottomSheetManager.hide();
      callback?.();
    };
    BottomSheetManager.show({
      key: 'global-error',
      content: React.createElement(ErrorSheet, { options, onDismiss: dismiss }),
      maxHeightRatio: 0.4,
      dismissOnBackdrop: true,
      onDismiss: () => options.onDismiss?.(),
    });
  },
  hide: () => BottomSheetManager.hide(),
};
