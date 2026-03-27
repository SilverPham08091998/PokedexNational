// Presentation - Confirm Email OTP Screen (Enter 6-digit code)
import React, { useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors, Spacing } from '@commons';
import {
  AppText,
  OTPInput,
  ScreenContainer,
  GlobalConfirm,
  GlobalError,
} from '@presentation/components';
import { ProfileStackScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import en from '@locales/en.json';

type Props = ProfileStackScreenProps<ScreenName.ConfirmEmailOTP>;

const ConfirmEmailOTPScreen: React.FC<Props> = ({ navigation, route }) => {
  const { email } = route.params;

  const [isComplete, setIsComplete] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleCodeChange = useCallback((code: string) => {
    setOtpCode(code);
    setIsComplete(code.length === 6);
  }, []);

  const handleResend = useCallback(() => {
    // TODO: Resend verification email
  }, []);

  const handleVerify = useCallback(async () => {
    if (!isComplete) return;
    setIsLoading(true);

    try {
      void otpCode; // will be used for backend verification
      GlobalConfirm.show({
        title: en.confirm_email_success,
        icon: 'checkmark-circle-outline',
        iconColor: Colors.success,
        okText: 'OK',
        onOk: () => navigation.popTo(ScreenName.ProfileMain),
      });
    } catch {
      GlobalError.show({ message: 'Verification failed.' });
    } finally {
      setIsLoading(false);
    }
  }, [isComplete, otpCode, navigation]);

  const descriptionText = en.confirm_email_otp_desc.replace('{email}', email);

  return (
    <ScreenContainer
      isHeader
      headerTitle={en.confirm_email_title}
      isFooter
      footerButtonTitle={en.confirm_email_otp_continue}
      onFooterButtonPress={handleVerify}
      footerButtonDisabled={!isComplete}
      footerButtonLoading={isLoading}
      backgroundColor={Colors.white}
      statusBarStyle="dark-content"
      scrollable
      keyboardAvoiding
    >
      {/* Title */}
      <View style={styles.titleContainer}>
        <AppText variant="h2" style={styles.title}>
          {en.confirm_email_otp_title}
        </AppText>
        <AppText variant="body" color={Colors.textSecondary} style={styles.description}>
          {descriptionText}
        </AppText>
      </View>

      {/* OTP Input + Resend timer */}
      <OTPInput
        onCodeChange={handleCodeChange}
        onResend={handleResend}
        notReceivedText={en.confirm_email_otp_not_received}
        resendTimerText={en.confirm_email_otp_resend}
        resendNowText={en.confirm_email_otp_resend_now}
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

export default ConfirmEmailOTPScreen;
