// Presentation - BottomSheet Manager
// Allows showing/hiding bottom sheets from any .ts file.
// Works with the BottomSheetHost component rendered in App.tsx.
import React from 'react';

// ─── Types ──────────────────────────────────────────────

export interface BottomSheetConfig {
  /** Unique key to prevent duplicate sheets */
  key: string;
  /** Content to render inside the sheet */
  content: React.ReactNode;
  /** Max height ratio (0-1). Default 0.7 */
  maxHeightRatio?: number;
  /** Show drag handle. Default true */
  showHandle?: boolean;
  /** Dismiss on backdrop tap. Default true */
  dismissOnBackdrop?: boolean;
  /** Called when sheet is dismissed */
  onDismiss?: () => void;
}

type BottomSheetListener = (config: BottomSheetConfig | null) => void;

// ─── Singleton Manager ──────────────────────────────────

class BottomSheetManagerClass {
  private listener: BottomSheetListener | null = null;
  private activeKey: string | null = null;

  /**
   * Register the host component's listener.
   * Called internally by BottomSheetHost.
   */
  registerListener(listener: BottomSheetListener) {
    this.listener = listener;
  }

  /**
   * Unregister the host component's listener.
   */
  unregisterListener() {
    this.listener = null;
  }

  /**
   * Show a bottom sheet.
   * If a sheet with the same key is already visible, it will be ignored.
   */
  show(config: BottomSheetConfig) {
    if (this.activeKey === config.key) return; // Prevent duplicates
    this.activeKey = config.key;
    this.listener?.(config);
  }

  /**
   * Hide the currently visible bottom sheet.
   */
  hide() {
    this.activeKey = null;
    this.listener?.(null);
  }

  /**
   * Check if a specific sheet is active.
   */
  isActive(key: string): boolean {
    return this.activeKey === key;
  }
}

export const BottomSheetManager = new BottomSheetManagerClass();
