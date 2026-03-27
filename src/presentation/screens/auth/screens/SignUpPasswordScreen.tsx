// Presentation - Sign Up Password Screen (Step 2: Password)
import React, { useState, useMemo, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors, Spacing } from '@commons';
import { AppInput, AppText, ScreenContainer } from '@presentation/components';
import { AuthScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import { isValidPassword } from '@utils/validation';
import en from '@locales/en.json';

type SignUpPasswordScreenProps = AuthScreenProps<ScreenName.SignUpPassword>;

const SignUpPasswordScreen: React.FC<SignUpPasswordScreenProps> = ({ navigation, route }) => {
  const { email } = route.params;

  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const isFormFilled = useMemo(() => password.trim().length > 0, [password]);

  const handleContinue = useCallback(() => {
    if (!isValidPassword(password)) {
      setPasswordError(en.error_short_password);
      return;
    }
    setPasswordError('');
    navigation.navigate(ScreenName.SignUpName, { email, password });
  }, [password, email, navigation]);

  const handlePasswordChange = useCallback(
    (text: string) => {
      setPassword(text);
      if (passwordError) setPasswordError('');
    },
    [passwordError],
  );

  return (
    <ScreenContainer
      isHeader
      isFooter
      headerTitle={en.signup_title}
      footerButtonTitle={en.signup_password_continue}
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
          {en.signup_password_subtitle}
        </AppText>
        <AppText variant="h2" style={styles.title}>
          {en.signup_password_title}
        </AppText>
      </View>

      {/* Password input */}
      <View style={styles.formContainer}>
        <AppInput
          placeholder={en.signup_password_placeholder}
          value={password}
          onChangeText={handlePasswordChange}
          error={passwordError || undefined}
          isPassword
          autoCapitalize="none"
          autoComplete="new-password"
          textContentType="newPassword"
          returnKeyType="done"
          leftIcon="lock-closed-outline"
          onSubmitEditing={isFormFilled ? handleContinue : undefined}
        />

        <AppText variant="caption" color={Colors.textSecondary} style={styles.hint}>
          {en.signup_password_hint}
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

export default SignUpPasswordScreen;
