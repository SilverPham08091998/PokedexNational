// Presentation - Forgot Password Screen (Step 1: Email)
import React, { useState, useMemo, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors, Spacing } from '@commons';
import { AppInput, AppText, ScreenContainer } from '@presentation/components';
import { AuthScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import { isValidEmail } from '@utils/validation';
import en from '@locales/en.json';

type ForgotPasswordScreenProps = AuthScreenProps<ScreenName.ForgotPassword>;

const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  const isFormFilled = useMemo(() => email.trim().length > 0, [email]);

  const handleContinue = useCallback(() => {
    if (!isValidEmail(email)) {
      setEmailError(en.error_invalid_email);
      return;
    }
    setEmailError('');
    navigation.navigate(ScreenName.ForgotPasswordOTP, { email: email.trim() });
  }, [email, navigation]);

  const handleEmailChange = useCallback(
    (text: string) => {
      setEmail(text);
      if (emailError) setEmailError('');
    },
    [emailError],
  );

  return (
    <ScreenContainer
      isHeader
      headerTitle={en.forgot_title}
      isFooter
      footerButtonTitle={en.forgot_continue}
      onFooterButtonPress={handleContinue}
      footerButtonDisabled={!isFormFilled}
      backgroundColor={Colors.white}
      statusBarStyle="dark-content"
      scrollable
      keyboardAvoiding
    >
      {/* Title */}
      <View style={styles.titleContainer}>
        <AppText variant="body" color={Colors.textSecondary} style={styles.subtitle}>
          {en.forgot_subtitle}
        </AppText>
        <AppText variant="h2" style={styles.title}>
          {en.forgot_email_title}
        </AppText>
      </View>

      {/* Email input */}
      <View style={styles.formContainer}>
        <AppInput
          placeholder={en.forgot_email_placeholder}
          value={email}
          onChangeText={handleEmailChange}
          error={emailError || undefined}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          textContentType="emailAddress"
          returnKeyType="done"
          leftIcon="mail-outline"
          onSubmitEditing={isFormFilled ? handleContinue : undefined}
        />

        <AppText variant="caption" color={Colors.textSecondary} style={styles.hint}>
          {en.forgot_email_hint}
        </AppText>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  titleContainer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  subtitle: {
    marginBottom: Spacing.xs,
  },
  title: {
    lineHeight: 36,
  },
  formContainer: {
    paddingHorizontal: Spacing.lg,
  },
  hint: {
    marginTop: -Spacing.sm,
    marginLeft: Spacing.xs,
  },
});

export default ForgotPasswordScreen;
