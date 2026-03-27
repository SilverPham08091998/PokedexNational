// Auth — Login Email Form (email + password inputs + forgot password)
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Spacing } from '@commons';
import { AppInput, AppText } from '@presentation/components';
import en from '@locales/en.json';

interface LoginFormProps {
  email: string;
  password: string;
  emailError: string;
  passwordError: string;
  isFormFilled: boolean;
  onEmailChange: (text: string) => void;
  onPasswordChange: (text: string) => void;
  onForgotPassword: () => void;
  onSubmit: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({
  email,
  password,
  emailError,
  passwordError,
  isFormFilled,
  onEmailChange,
  onPasswordChange,
  onForgotPassword,
  onSubmit,
}) => (
  <View style={styles.formContainer}>
    <AppInput
      placeholder={en.login_email_placeholder}
      value={email}
      onChangeText={onEmailChange}
      error={emailError || undefined}
      keyboardType="email-address"
      autoCapitalize="none"
      autoCorrect={false}
      autoComplete="email"
      textContentType="emailAddress"
      returnKeyType="next"
      leftIcon="mail-outline"
    />

    <AppInput
      placeholder={en.login_password_placeholder}
      value={password}
      onChangeText={onPasswordChange}
      error={passwordError || undefined}
      isPassword
      autoCapitalize="none"
      autoComplete="password"
      textContentType="password"
      returnKeyType="done"
      leftIcon="lock-closed-outline"
      onSubmitEditing={isFormFilled ? onSubmit : undefined}
    />

    <TouchableOpacity
      onPress={onForgotPassword}
      style={styles.forgotButton}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
    >
      <AppText variant="bodySmall" color={Colors.secondary}>
        {en.login_forgot_password}
      </AppText>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  formContainer: {
    paddingHorizontal: Spacing.lg,
  },
  forgotButton: {
    alignSelf: 'flex-end',
    marginTop: -Spacing.sm,
  },
});

export default React.memo(LoginForm);
