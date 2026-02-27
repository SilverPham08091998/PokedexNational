/**
 * useResponsive hook
 *
 * Re-exports all responsive helpers as reactive values
 * that update when the window dimensions change (e.g. rotation).
 */

import { useState, useEffect, useCallback } from 'react';
import { Dimensions, ScaledSize } from 'react-native';
import {
  updateMetrics,
  wp,
  hp,
  fp,
  moderateScale,
  getScreenWidth,
  getScreenHeight,
  isSmallDevice,
  isTablet,
  isTallDevice,
  getDeviceSize,
  responsive,
  type DeviceSize,
} from '@utils/responsive';

interface ResponsiveMetrics {
  /** Current screen width in logical pts */
  screenWidth: number;
  /** Current screen height in logical pts */
  screenHeight: number;
  /** Width-percentage scaler */
  wp: typeof wp;
  /** Height-percentage scaler */
  hp: typeof hp;
  /** Font-point scaler */
  fp: typeof fp;
  /** Moderate scaler */
  moderateScale: typeof moderateScale;
  /** < 375 pts wide */
  isSmall: boolean;
  /** ≥ 768 pts wide */
  isTablet: boolean;
  /** Aspect > 2:1 */
  isTall: boolean;
  /** 'small' | 'medium' | 'large' */
  deviceSize: DeviceSize;
  /** Pick value per device size */
  responsive: typeof responsive;
}

export function useResponsive(): ResponsiveMetrics {
  const [, forceUpdate] = useState(0);

  const handleChange = useCallback(({ window: _window }: { window: ScaledSize }) => {
    updateMetrics();
    forceUpdate((n) => n + 1);
  }, []);

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', handleChange);
    return () => subscription.remove();
  }, [handleChange]);

  return {
    screenWidth: getScreenWidth(),
    screenHeight: getScreenHeight(),
    wp,
    hp,
    fp,
    moderateScale,
    isSmall: isSmallDevice(),
    isTablet: isTablet(),
    isTall: isTallDevice(),
    deviceSize: getDeviceSize(),
    responsive,
  };
}
