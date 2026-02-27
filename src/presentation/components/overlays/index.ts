// Overlays — Barrel Export
export type {
  LoadingOptions,
  ConfirmOptions,
  ErrorOptions,
  OverlayType,
  OverlayEntry,
  OverlayContextValue,
} from './overlayTypes';

export { default as LoadingOverlay } from './LoadingOverlay';
export { default as ConfirmOverlay } from './ConfirmOverlay';
export { default as ErrorOverlay } from './ErrorOverlay';

export {
  GlobalLoading,
  GlobalConfirm,
  GlobalError,
  registerOverlayRefs,
  unregisterOverlayRefs,
} from './OverlayStatics';
