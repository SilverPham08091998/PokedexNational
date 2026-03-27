// Presentation - Forgot Password OTP Screen (Step 2: Enter Code)
import React, { useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors, Spacing } from '@commons';
import { AppText, OTPInput, ScreenContainer } from '@presentation/components';
import { AuthScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import en from '@locales/en.json';

type ForgotPasswordOTPScreenProps = AuthScreenProps<ScreenName.ForgotPasswordOTP>;

const ForgotPasswordOTPScreen: React.FC<ForgotPasswordOTPScreenProps> = ({ route }) => {
  const { email } = route.params;

  const [isComplete, setIsComplete] = useState(false);
  const [otpCode, setOtpCode] = useState('');

  const handleCodeChange = useCallback((code: string) => {
    setOtpCode(code);
    setIsComplete(code.length === 6);
  }, []);

  const handleResend = useCallback(() => {
    // TODO: Resend OTP via Firebase / backend
  }, []);

  const handleContinue = useCallback(() => {
    void otpCode; // will be used for backend verification
    // TODO: Verify OTP code and navigate to reset password screen
  }, [otpCode]);

  const descriptionText = en.forgot_otp_desc.replace('{email}', email);

  return (
    <ScreenContainer
      isHeader
      headerTitle={en.forgot_title}
      isFooter
      footerButtonTitle={en.forgot_continue}
      onFooterButtonPress={handleContinue}
      footerButtonDisabled={!isComplete}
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

      {/* OTP Input + Resend timer */}
      <OTPInput
        onCodeChange={handleCodeChange}
        onResend={handleResend}
        notReceivedText={en.forgot_otp_not_received}
        resendTimerText={en.forgot_otp_resend}
        resendNowText={en.forgot_otp_resend_now}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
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
});

export default ForgotPasswordOTPScreen;
