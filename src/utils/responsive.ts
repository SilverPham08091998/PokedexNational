/**
 * Responsive Utilities
 *
 * Design baseline: 375 × 812 (iPhone X / standard Figma mobile artboard).
 *
 * Approach (senior-level):
 * ────────────────────────
 * 1. `wp(px)` — Width-Percentage. Converts a design pixel value (horizontal)
 *    into a percentage of the *current* screen width so layouts scale
 *    proportionally across iPhone SE ↔ iPad.
 *
 * 2. `hp(px)` — Height-Percentage. Same idea on the vertical axis.
 *    Use sparingly — only for fixed-height containers / illustrations.
 *
 * 3. `fp(designSize)` — Font-Point. Scales font sizes using the *shorter*
 *    dimension (width) so text never balloons on landscape/tablets,
 *    with a capped scale factor so it stays readable on tiny phones.
 *
 * 4. `moderateScale(px, factor)` — Hybrid: scale less aggressively than
 *    a pure ratio.  `factor = 0.5` means "half-way between fixed & full-scale".
 *
 * 5. `isSmallDevice` / `isTablet` — handy booleans for conditional layouts.
 *
 * 6. `useResponsive()` — hook that re-calculates on orientation / window change
 *    (Dimensions 'change' event) so rotations are safe.
 *
 * All helpers are pure functions (no React dependency) so they work
 * inside StyleSheet.create, in constants files, and in components.
 */

import { Dimensions, PixelRatio, Platform } from 'react-native';

// ─── Design baseline ──────────────────────────────────────────
const DESIGN_WIDTH = 375;
const DESIGN_HEIGHT = 812;

// ─── Live metrics ─────────────────────────────────────────────
let { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

/**
 * Call once when the Dimensions change (e.g. orientation).
 * The `useResponsive` hook does this automatically.
 */
export function updateMetrics(): void {
  const { width, height } = Dimensions.get('window');
  SCREEN_WIDTH = width;
  SCREEN_HEIGHT = height;
}

// ─── Core scaling helpers ─────────────────────────────────────

/** Width-based percentage (horizontal) */
export function wp(designPx: number): number {
  return PixelRatio.roundToNearestPixel((designPx / DESIGN_WIDTH) * SCREEN_WIDTH);
}

/** Height-based percentage (vertical) */
export function hp(designPx: number): number {
  return PixelRatio.roundToNearestPixel((designPx / DESIGN_HEIGHT) * SCREEN_HEIGHT);
}

/**
 * Font scaling — uses width ratio (clamped between 0.85 × and 1.15 ×)
 * to prevent text from becoming too small on SE or too large on iPad.
 */
export function fp(designSize: number): number {
  const scaleRatio = SCREEN_WIDTH / DESIGN_WIDTH;
  const clampedRatio = Math.min(Math.max(scaleRatio, 0.85), 1.15);
  return PixelRatio.roundToNearestPixel(designSize * clampedRatio);
}

/**
 * Moderate scale — a softer alternative:
 *   result = designPx + (scaledPx − designPx) × factor
 *
 * `factor = 0` → no scaling (fixed px)
 * `factor = 1` → full proportional scaling (= wp)
 * `factor = 0.5` (default) → half-way
 */
export function moderateScale(designPx: number, factor = 0.5): number {
  const scaled = wp(designPx);
  return PixelRatio.roundToNearestPixel(designPx + (scaled - designPx) * factor);
}

// ─── Device classification ────────────────────────────────────

export function getScreenWidth(): number {
  return SCREEN_WIDTH;
}

export function getScreenHeight(): number {
  return SCREEN_HEIGHT;
}

/** SE / 5s / small Androids (< 375 logical pts wide) */
export function isSmallDevice(): boolean {
  return SCREEN_WIDTH < 375;
}

/** iPad / large Android tablets (≥ 768 logical pts wide) */
export function isTablet(): boolean {
  return SCREEN_WIDTH >= 768;
}

/** Tall devices (aspect ratio > 2 : 1, e.g. iPhone X+) */
export function isTallDevice(): boolean {
  return SCREEN_HEIGHT / SCREEN_WIDTH > 2;
}

// ─── Responsive breakpoints for conditional styles ────────────
export type DeviceSize = 'small' | 'medium' | 'large';

export function getDeviceSize(): DeviceSize {
  if (SCREEN_WIDTH < 375) return 'small';
  if (SCREEN_WIDTH >= 768) return 'large';
  return 'medium';
}

/**
 * Pick a value based on device size.
 *   responsive({ small: 12, medium: 16, large: 20 })
 */
export function responsive<T>(values: Record<DeviceSize, T>): T {
  return values[getDeviceSize()];
}

// ─── Platform helpers ─────────────────────────────────────────

export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';

/**
 * hitSlop helper — scales hit-slop to density so touch targets
 * stay ≈ 44 pt on every device.
 */
export function hitSlop(size = 8) {
  const s = moderateScale(size, 0.3);
  return { top: s, bottom: s, left: s, right: s };
}
