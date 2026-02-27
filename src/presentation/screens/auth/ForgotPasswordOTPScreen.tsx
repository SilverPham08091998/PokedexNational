// Presentation - Forgot Password OTP Screen (Step 2: Enter Code)
import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '@commons';
import { moderateScale, fp } from '@utils/responsive';
import { AppButton, AppText, ScreenContainer } from '@presentation/components';
import { AuthScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import en from '@locales/en.json';

const OTP_LENGTH = 6;
const RESEND_TIMER_SECONDS = 59;

type ForgotPasswordOTPScreenProps = AuthScreenProps<ScreenName.ForgotPasswordOTP>;

const ForgotPasswordOTPScreen: React.FC<ForgotPasswordOTPScreenProps> = ({ navigation, route }) => {
  const { email } = route.params;

  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [timer, setTimer] = useState(RESEND_TIMER_SECONDS);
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
  const isOtpComplete = otp.every((digit) => digit.length === 1);

  const handleOtpChange = useCallback(
    (text: string, index: number) => {
      // Only allow digits
      const digit = text.replace(/[^0-9]/g, '');
      if (digit.length > 1) return;

      const newOtp = [...otp];
      newOtp[index] = digit;
      setOtp(newOtp);

      // Auto-focus next input
      if (digit.length === 1 && index < OTP_LENGTH - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    },
    [otp],
  );

  const handleKeyPress = useCallback(
    (e: NativeSyntheticEvent<TextInputKeyPressEventData>, index: number) => {
      // Handle backspace → focus previous input
      if (e.nativeEvent.key === 'Backspace' && otp[index] === '' && index > 0) {
        const newOtp = [...otp];
        newOtp[index - 1] = '';
        setOtp(newOtp);
        inputRefs.current[index - 1]?.focus();
      }
    },
    [otp],
  );

  const handleResend = useCallback(() => {
    if (!canResend) return;
    // TODO: Resend OTP via Firebase / backend
    setTimer(RESEND_TIMER_SECONDS);
    setCanResend(false);
    setOtp(Array(OTP_LENGTH).fill(''));
    inputRefs.current[0]?.focus();
  }, [canResend]);

  const handleContinue = useCallback(() => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const code = otp.join('');
    // TODO: Verify OTP code and navigate to reset password screen
  }, [otp]);

  const handleGoBack = () => {
    navigation.goBack();
  };

  // Format timer display
  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // ─── Description text with email ────────────────────
  const descriptionText = en.forgot_otp_desc.replace('{email}', email);

  // ─── Header ──────────────────────────────────────────
  const headerContent = (
    <View style={styles.header}>
      <TouchableOpacity
        onPress={handleGoBack}
        style={styles.backButton}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Ionicons name="arrow-back" size={moderateScale(24)} color={Colors.textPrimary} />
      </TouchableOpacity>
      <AppText variant="h3" style={styles.headerTitle}>
        {en.forgot_title}
      </AppText>
      <View style={styles.headerSpacer} />
    </View>
  );

  // ─── Footer ──────────────────────────────────────────
  const footerContent = (
    <View style={styles.footer}>
      <AppButton
        title={en.forgot_continue}
        onPress={handleContinue}
        variant="primary"
        size="lg"
        disabled={!isOtpComplete}
      />
    </View>
  );

  return (
    <ScreenContainer
      header={headerContent}
      footer={footerContent}
      backgroundColor={Colors.white}
      statusBarStyle="dark-content"
      scrollable
      keyboardAvoiding
    >
      {/* Title */}
      <View style={styles.titleContainer}>
        <AppText variant="h2" style={styles.title}>
          {en.forgot_otp_title}
        </AppText>
        <AppText variant="body" color={Colors.textSecondary} style={styles.description}>
          {descriptionText}
        </AppText>
      </View>

      {/* OTP Inputs */}
      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => {
              inputRefs.current[index] = ref;
            }}
            style={[styles.otpInput, digit.length > 0 && styles.otpInputFilled]}
            value={digit}
            onChangeText={(text) => handleOtpChange(text, index)}
            onKeyPress={(e) => handleKeyPress(e, index)}
            keyboardType="number-pad"
            maxLength={1}
            selectTextOnFocus
            textContentType="oneTimeCode"
          />
        ))}
      </View>

      {/* Resend timer */}
      <View style={styles.resendContainer}>
        <AppText variant="bodySmall" color={Colors.textSecondary}>
          {en.forgot_otp_not_received}
        </AppText>
        {canResend ? (
          <TouchableOpacity
            onPress={handleResend}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <AppText variant="bodySmall" color={Colors.primary} style={styles.resendLink}>
              {en.forgot_otp_resend_now}
            </AppText>
          </TouchableOpacity>
        ) : (
          <AppText variant="bodySmall" color={Colors.primary} style={styles.resendLink}>
            {en.forgot_otp_resend.replace('{seconds}', formatTimer(timer))}
          </AppText>
        )}
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  backButton: {
    padding: Spacing.xs,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
  },
  headerSpacer: {
    width: moderateScale(32),
  },
  titleContainer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  description: {
    textAlign: 'center',
    lineHeight: 22,
  },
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
    backgroundColor: Colors.white,
  },
  otpInputFilled: {
    borderColor: Colors.primary,
    backgroundColor: Colors.inputBackground,
  },
  resendContainer: {
    alignItems: 'center',
    paddingTop: Spacing.md,
  },
  resendLink: {
    marginTop: Spacing.xs,
    fontWeight: '600',
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
});

export default ForgotPasswordOTPScreen;
