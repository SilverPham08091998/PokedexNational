// Presentation - Global Overlay Provider (Loading-only Orchestrator)
// Confirm & Error are now handled by BottomSheetManager.
// This provider only manages the Loading overlay (blocks interaction).
import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { LoadingOverlay, registerOverlayRefs, unregisterOverlayRefs } from './overlays';
import type { LoadingOptions, ConfirmOptions, ErrorOptions, OverlayContextValue } from './overlays';
import { GlobalConfirm, GlobalError } from './overlays';

// ─── Context ────────────────────────────────────────────

const OverlayContext = createContext<OverlayContextValue | null>(null);

export const useOverlay = (): OverlayContextValue => {
  const ctx = useContext(OverlayContext);
  if (!ctx) throw new Error('useOverlay must be used within GlobalOverlayProvider');
  return ctx;
};

// ─── Provider ───────────────────────────────────────────

export const GlobalOverlayProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loadingOptions, setLoadingOptions] = useState<LoadingOptions | null>(null);

  // ─── Loading API ──────────────────────────────────────
  const showLoading = useCallback((options?: LoadingOptions) => {
    setLoadingOptions(options ?? {});
  }, []);

  const hideLoading = useCallback(() => {
    setLoadingOptions(null);
  }, []);

  // ─── Delegated to BottomSheetManager (for context API compat) ─
  const showConfirm = useCallback((options: ConfirmOptions) => {
    GlobalConfirm.show(options);
  }, []);
  const hideConfirm = useCallback(() => {
    GlobalConfirm.hide();
  }, []);
  const showError = useCallback((options: ErrorOptions) => {
    GlobalError.show(options);
  }, []);
  const hideError = useCallback(() => {
    GlobalError.hide();
  }, []);

  // Register static refs (only loading now)
  useEffect(() => {
    registerOverlayRefs({ showLoading, hideLoading });
    return unregisterOverlayRefs;
  }, [showLoading, hideLoading]);

  const contextValue: OverlayContextValue = {
    showLoading,
    hideLoading,
    showConfirm,
    hideConfirm,
    showError,
    hideError,
  };

  return (
    <OverlayContext.Provider value={contextValue}>
      {children}
      {loadingOptions && <LoadingOverlay options={loadingOptions} />}
    </OverlayContext.Provider>
  );
};
