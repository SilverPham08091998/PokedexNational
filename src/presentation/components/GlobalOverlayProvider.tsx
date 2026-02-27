// Presentation - Global Overlay Provider (Slim Orchestrator)
// Queue system: only ONE overlay at a time, pending overlays auto-show after dismiss.
import React, { createContext, useContext, useRef, useState, useCallback, useEffect } from 'react';
import {
  LoadingOverlay,
  ConfirmOverlay,
  ErrorOverlay,
  registerOverlayRefs,
  unregisterOverlayRefs,
} from './overlays';
import type {
  LoadingOptions,
  ConfirmOptions,
  ErrorOptions,
  OverlayType,
  OverlayEntry,
  OverlayContextValue,
} from './overlays';

// ─── Context ────────────────────────────────────────────

const OverlayContext = createContext<OverlayContextValue | null>(null);

export const useOverlay = (): OverlayContextValue => {
  const ctx = useContext(OverlayContext);
  if (!ctx) throw new Error('useOverlay must be used within GlobalOverlayProvider');
  return ctx;
};

// ─── Provider ───────────────────────────────────────────

export const GlobalOverlayProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const nextId = useRef(0);
  const [activeOverlay, setActiveOverlay] = useState<OverlayEntry | null>(null);
  const queueRef = useRef<OverlayEntry[]>([]);

  // Process next in queue
  const processQueue = useCallback(() => {
    if (queueRef.current.length > 0) {
      const next = queueRef.current.shift()!;
      setActiveOverlay(next);
    }
  }, []);

  // Dismiss current overlay, then process queue
  const dismissCurrent = useCallback(
    (type: OverlayType, callback?: () => void) => {
      queueRef.current = queueRef.current.filter((e) => e.type !== type);
      if (activeOverlay?.type === type) {
        setActiveOverlay(null);
        callback?.();
        setTimeout(() => processQueue(), 100);
      } else {
        callback?.();
      }
    },
    [activeOverlay, processQueue],
  );

  // Generic dismiss for overlay buttons
  const handleDismiss = useCallback(
    (callback?: () => void) => {
      if (!activeOverlay) return;
      setActiveOverlay(null);
      callback?.();
      setTimeout(() => processQueue(), 100);
    },
    [activeOverlay, processQueue],
  );

  // Enqueue helper
  const enqueue = useCallback(
    (type: OverlayType, options: OverlayEntry['options']) => {
      const entry: OverlayEntry = { type, id: nextId.current++, options };
      if (!activeOverlay && queueRef.current.length === 0) {
        setActiveOverlay(entry);
      } else {
        if (type === 'loading') {
          queueRef.current = queueRef.current.filter((e) => e.type !== 'loading');
        }
        queueRef.current.push(entry);
      }
    },
    [activeOverlay],
  );

  // ─── API ──────────────────────────────────────────────
  const showLoading = useCallback(
    (options?: LoadingOptions) => enqueue('loading', options ?? {}),
    [enqueue],
  );
  const hideLoading = useCallback(() => dismissCurrent('loading'), [dismissCurrent]);
  const showConfirm = useCallback(
    (options: ConfirmOptions) => enqueue('confirm', options),
    [enqueue],
  );
  const hideConfirm = useCallback(() => dismissCurrent('confirm'), [dismissCurrent]);
  const showError = useCallback((options: ErrorOptions) => enqueue('error', options), [enqueue]);
  const hideError = useCallback(() => dismissCurrent('error'), [dismissCurrent]);

  // Register static refs
  useEffect(() => {
    registerOverlayRefs({
      showLoading,
      hideLoading,
      showConfirm,
      hideConfirm,
      showError,
      hideError,
    });
    return unregisterOverlayRefs;
  }, [showLoading, hideLoading, showConfirm, hideConfirm, showError, hideError]);

  const contextValue: OverlayContextValue = {
    showLoading,
    hideLoading,
    showConfirm,
    hideConfirm,
    showError,
    hideError,
  };

  // ─── Render ───────────────────────────────────────────
  const renderOverlay = () => {
    if (!activeOverlay) return null;

    switch (activeOverlay.type) {
      case 'loading':
        return (
          <LoadingOverlay
            key={activeOverlay.id}
            options={activeOverlay.options as LoadingOptions}
          />
        );
      case 'confirm':
        return (
          <ConfirmOverlay
            key={activeOverlay.id}
            options={activeOverlay.options as ConfirmOptions}
            onDismiss={handleDismiss}
          />
        );
      case 'error':
        return (
          <ErrorOverlay
            key={activeOverlay.id}
            options={activeOverlay.options as ErrorOptions}
            onDismiss={handleDismiss}
          />
        );
      default:
        return null;
    }
  };

  return (
    <OverlayContext.Provider value={contextValue}>
      {children}
      {renderOverlay()}
    </OverlayContext.Provider>
  );
};
