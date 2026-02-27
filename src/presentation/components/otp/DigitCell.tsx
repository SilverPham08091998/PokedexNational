// OTP — Animated Digit Cell
import React, { useEffect, useRef } from 'react';
import { StyleSheet, TextInput } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
} from 'react-native-reanimated';
import { Colors } from '@commons';
import { moderateScale, fp } from '@utils/responsive';

interface DigitCellProps {
  digit: string;
  focused: boolean;
}

const DigitCell: React.FC<DigitCellProps> = ({ digit, focused }) => {
  const cellScale = useSharedValue(1);
  const prevDigit = useRef('');

  useEffect(() => {
    if (digit.length === 1 && prevDigit.current === '') {
      cellScale.value = withSequence(
        withSpring(1.15, { damping: 6, stiffness: 500 }),
        withSpring(1, { damping: 10, stiffness: 300 }),
      );
    }
    prevDigit.current = digit;
  }, [digit, cellScale]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cellScale.value }],
  }));

  return (
    <Animated.View style={[styles.otpCellWrap, animStyle]}>
      <TextInput
        style={[
          styles.otpInput,
          digit.length > 0 && styles.otpInputFilled,
          focused && styles.otpInputFocused,
        ]}
        value={digit}
        editable={false}
        pointerEvents="none"
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  otpCellWrap: {},
  otpInput: {
    width: moderateScale(48),
    height: moderateScale(56),
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: moderateScale(12),
    textAlign: 'center',
    fontSize: fp(20),
    fontWeight: '600',
    color: Colors.textPrimary,
    backgroundColor: Colors.inputBackground,
  },
  otpInputFilled: {
    borderColor: Colors.secondary,
    backgroundColor: Colors.white,
  },
  otpInputFocused: {
    borderColor: Colors.primary,
    backgroundColor: Colors.white,
  },
});

export default React.memo(DigitCell);
