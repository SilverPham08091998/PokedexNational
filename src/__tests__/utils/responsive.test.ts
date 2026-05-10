// Mock react-native Dimensions before importing responsive
jest.mock('react-native', () => {
  const rn = jest.requireActual('react-native');
  rn.Dimensions.get = jest.fn().mockReturnValue({ width: 375, height: 812 });
  return rn;
});

import {
  wp,
  hp,
  fp,
  moderateScale,
  isSmallDevice,
  isTablet,
  isTallDevice,
  getDeviceSize,
  responsive,
  hitSlop,
  getScreenWidth,
  getScreenHeight,
  updateMetrics,
} from '@utils/responsive';

describe('responsive utilities (375×812 baseline)', () => {
  // ─── wp ────────────────────────────────────────────────────
  describe('wp', () => {
    it('should_return375_when_designPixelIs375', () => {
      expect(wp(375)).toBeCloseTo(375, 0);
    });

    it('should_returnHalfWidth_when_halfDesignWidth', () => {
      expect(wp(187.5)).toBeCloseTo(188, 0);
    });

    it('should_returnPositive_when_anyPositiveInput', () => {
      expect(wp(100)).toBeGreaterThan(0);
    });
  });

  // ─── hp ────────────────────────────────────────────────────
  describe('hp', () => {
    it('should_return812_when_designHeightIs812', () => {
      expect(hp(812)).toBeCloseTo(812, 0);
    });

    it('should_returnPositive_when_anyPositiveInput', () => {
      expect(hp(100)).toBeGreaterThan(0);
    });
  });

  // ─── fp ────────────────────────────────────────────────────
  describe('fp', () => {
    it('should_returnCloseToDesignSize_when_screenMatchesDesign', () => {
      expect(fp(16)).toBeCloseTo(16, 0);
    });

    it('should_returnPositive_when_anyPositiveInput', () => {
      expect(fp(14)).toBeGreaterThan(0);
    });
  });

  // ─── moderateScale ─────────────────────────────────────────
  describe('moderateScale', () => {
    it('should_returnSameAsInput_when_noScaling', () => {
      expect(moderateScale(16)).toBeCloseTo(16, 0);
    });

    it('should_returnPositive_when_anyPositiveInput', () => {
      expect(moderateScale(8)).toBeGreaterThan(0);
    });

    it('should_respectFactor0_as_fixed', () => {
      // factor=0 means no scaling beyond design: result ≈ designPx
      expect(moderateScale(20, 0)).toBeCloseTo(20, 0);
    });
  });

  // ─── device classification ─────────────────────────────────
  describe('device classification', () => {
    it('should_notBeSmallDevice_when_width375', () => {
      expect(isSmallDevice()).toBe(false);
    });

    it('should_notBeTablet_when_width375', () => {
      expect(isTablet()).toBe(false);
    });

    it('should_beTallDevice_when_ratio_gt_2', () => {
      // 812/375 ≈ 2.17 > 2
      expect(isTallDevice()).toBe(true);
    });

    it('should_returnMedium_when_width375', () => {
      expect(getDeviceSize()).toBe('medium');
    });
  });

  // ─── responsive helper ─────────────────────────────────────
  it('should_returnMediumValue_when_deviceIsMedium', () => {
    const result = responsive({ small: 12, medium: 16, large: 20 });
    expect(result).toBe(16);
  });

  // ─── getScreenWidth / getScreenHeight ──────────────────────
  it('should_return375_from_getScreenWidth', () => {
    expect(getScreenWidth()).toBe(375);
  });

  it('should_return812_from_getScreenHeight', () => {
    expect(getScreenHeight()).toBe(812);
  });

  // ─── hitSlop ───────────────────────────────────────────────
  it('should_returnObjectWithFourSides_when_hitSlopCalled', () => {
    const slop = hitSlop(8);
    expect(slop).toHaveProperty('top');
    expect(slop).toHaveProperty('bottom');
    expect(slop).toHaveProperty('left');
    expect(slop).toHaveProperty('right');
    expect(slop.top).toBeGreaterThan(0);
  });

  // ─── updateMetrics ─────────────────────────────────────────
  describe('updateMetrics', () => {
    afterEach(() => {
      // Restore original dimensions after each test
      const { Dimensions } = require('react-native');
      (Dimensions.get as jest.Mock).mockReturnValueOnce({ width: 375, height: 812 });
      updateMetrics();
    });

    it('should_updateScreenWidth_when_dimensionsChange', () => {
      const { Dimensions } = require('react-native');
      (Dimensions.get as jest.Mock).mockReturnValueOnce({ width: 414, height: 896 });
      updateMetrics();
      expect(getScreenWidth()).toBe(414);
    });

    it('should_updateScreenHeight_when_dimensionsChange', () => {
      const { Dimensions } = require('react-native');
      (Dimensions.get as jest.Mock).mockReturnValueOnce({ width: 414, height: 896 });
      updateMetrics();
      expect(getScreenHeight()).toBe(896);
    });
  });
});
