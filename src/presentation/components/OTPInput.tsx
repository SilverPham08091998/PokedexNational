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
import { Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { DigitCell, ResendTimer } from './otp';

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

      if (digit.length === 1 && index < length - 1) {
        inputRefs.current[index + 1]?.focus();
      }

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
      <ResendTimer
        canResend={canResend}
        timer={timer}
        onResend={handleResend}
        notReceivedText={notReceivedText}
        resendTimerText={resendTimerText}
        resendNowText={resendNowText}
      />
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
  hiddenInput: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },
});

export default React.memo(OTPInput);
