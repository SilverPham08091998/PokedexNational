// Presentation - Reusable OTP Input Component
import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
  StyleProp,
  ViewStyle,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
} from 'react-native-reanimated';
import { Colors, Spacing } from '@commons';
import { moderateScale, fp } from '@utils/responsive';
import AppText from './AppText';

// ─── Animated OTP Digit Cell ──────────────────────────
interface DigitCellProps {
  digit: string;
  focused: boolean;
}

const DigitCell: React.FC<DigitCellProps> = ({ digit, focused }) => {
  const cellScale = useSharedValue(1);
  const prevDigit = useRef('');

  useEffect(() => {
    if (digit.length === 1 && prevDigit.current === '') {
      // Bounce on fill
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

interface OTPInputProps {
  /** Number of OTP digits, default 6 */
  length?: number;
  /** Called with the current OTP string whenever it changes */
  onCodeChange?: (code: string) => void;
  /** Called with the complete OTP code when all digits are filled */
  onCodeFilled?: (code: string) => void;
  /** Resend timer duration in seconds, default 59 */
  resendTimerSeconds?: number;
  /** Called when "Resend now" is tapped */
  onResend?: () => void;
  /** Label: "Didn't receive the code?" */
  notReceivedText?: string;
  /** Label: "Resend in {seconds}s" — must include {seconds} placeholder */
  resendTimerText?: string;
  /** Label: "Resend now" */
  resendNowText?: string;
  /** Container style override */
  style?: StyleProp<ViewStyle>;
}

const OTPInput: React.FC<OTPInputProps> = ({
  length = 6,
  onCodeChange,
  onCodeFilled,
  resendTimerSeconds = 59,
  onResend,
  notReceivedText = "Didn't receive the code?",
  resendTimerText = 'Resend in {seconds}s',
  resendNowText = 'Resend now',
  style,
}) => {
  const [otp, setOtp] = useState<string[]>(Array(length).fill(''));
  const [timer, setTimer] = useState(resendTimerSeconds);
  const [canResend, setCanResend] = useState(false);

  const inputRefs = useRef<(TextInput | null)[]>([]);

  // ─── Countdown timer ────────────────────────────────
  useEffect(() => {
    if (timer <= 0) {
      setCanResend(true);
      return;
    }

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  // ─── OTP input handlers ─────────────────────────────
  const handleOtpChange = useCallback(
    (text: string, index: number) => {
      const digit = text.replace(/[^0-9]/g, '');
      if (digit.length > 1) return;

      const newOtp = [...otp];
      newOtp[index] = digit;
      setOtp(newOtp);

      const code = newOtp.join('');
      onCodeChange?.(code);

      // Auto-focus next input
      if (digit.length === 1 && index < length - 1) {
        inputRefs.current[index + 1]?.focus();
      }

      // Notify when complete
      if (newOtp.every((d) => d.length === 1)) {
        onCodeFilled?.(code);
      }
    },
    [otp, length, onCodeChange, onCodeFilled],
  );

  const handleKeyPress = useCallback(
    (e: NativeSyntheticEvent<TextInputKeyPressEventData>, index: number) => {
      if (e.nativeEvent.key === 'Backspace' && otp[index] === '' && index > 0) {
        const newOtp = [...otp];
        newOtp[index - 1] = '';
        setOtp(newOtp);
        onCodeChange?.(newOtp.join(''));
        inputRefs.current[index - 1]?.focus();
      }
    },
    [otp, onCodeChange],
  );

  const handleResend = useCallback(() => {
    if (!canResend) return;
    setTimer(resendTimerSeconds);
    setCanResend(false);
    setOtp(Array(length).fill(''));
    onCodeChange?.('');
    inputRefs.current[0]?.focus();
    onResend?.();
  }, [canResend, resendTimerSeconds, length, onCodeChange, onResend]);

  // Format timer display
  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View style={style}>
      {/* OTP digit inputs */}
      <View style={styles.otpContainer}>
        {otp.map((digit, index) => {
          const isFocused =
            index === otp.findIndex((d) => d === '') ||
            (otp.every((d) => d.length === 1) && index === length - 1);
          return (
            <TouchableOpacity
              key={index}
              activeOpacity={0.8}
              onPress={() => inputRefs.current[index]?.focus()}
            >
              <DigitCell digit={digit} focused={isFocused} />
              {/* Hidden real input for keyboard */}
              <TextInput
                ref={(ref) => {
                  inputRefs.current[index] = ref;
                }}
                style={styles.hiddenInput}
                value={digit}
                onChangeText={(text) => handleOtpChange(text, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                keyboardType="number-pad"
                maxLength={1}
                selectTextOnFocus
                textContentType="oneTimeCode"
                caretHidden
              />
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Resend timer */}
      <View style={styles.resendContainer}>
        <AppText variant="bodySmall" color={Colors.textSecondary}>
          {notReceivedText}
        </AppText>
        {canResend ? (
          <TouchableOpacity
            onPress={handleResend}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <AppText variant="bodySmall" color={Colors.primary} style={styles.resendLink}>
              {resendNowText}
            </AppText>
          </TouchableOpacity>
        ) : (
          <AppText variant="bodySmall" color={Colors.primary} style={styles.resendLink}>
            {resendTimerText.replace('{seconds}', formatTimer(timer))}
          </AppText>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: moderateScale(10),
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
  },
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
  otpCellWrap: {
    // wrapper for Animated.View scale
  },
  hiddenInput: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },
  resendContainer: {
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.xs,
  },
  resendLink: {
    fontWeight: '600',
  },
});

export default React.memo(OTPInput);
