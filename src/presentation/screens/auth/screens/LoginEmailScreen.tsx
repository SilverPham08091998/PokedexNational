// Presentation - Login Email Screen (Email + Password Form)
import React, { useCallback, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '@lib/hooks';
import { clearAuthError, signInRequest } from '@redux/auth/actions';
import { Colors, Spacing } from '@commons';
import {
  AppText,
  GlobalConfirm,
  GlobalError,
  GlobalLoading,
  ScreenContainer,
} from '@presentation/components';
import { AuthScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import { isValidEmail, isValidPassword } from '@utils/validation';
import { useBiometricAuth } from '@presentation/hooks';
import { setLastEmail } from '@infrastructure/storage';
import en from '@locales/en.json';
import LoginForm from '../components/LoginForm';

type LoginEmailScreenProps = AuthScreenProps<ScreenName.LoginEmail>;

const LoginEmailScreen: React.FC<LoginEmailScreenProps> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const dispatch = useAppDispatch();
  const { isLoading, error, isAuthenticated } = useAppSelector((state) => state.auth);
  const { isAvailable, isEnabled, biometryLabel, enableBiometric } = useBiometricAuth();
  const credentialsRef = useRef<{ email: string; password: string } | null>(null);

  const isFormFilled = useMemo(
    () => email.trim().length > 0 && password.trim().length > 0,
    [email, password],
  );

  const validateAndSubmit = useCallback(() => {
    let hasError = false;

    if (!isValidEmail(email)) {
      setEmailError(en.error_invalid_email);
      hasError = true;
    } else {
      setEmailError('');
    }

    if (!isValidPassword(password)) {
      setPasswordError(en.error_short_password);
      hasError = true;
    } else {
      setPasswordError('');
    }

    if (!hasError) {
      credentialsRef.current = { email: email.trim(), password };
      dispatch(signInRequest(email, password));
    }
  }, [email, password, dispatch]);

  // Show / hide loading overlay
  React.useEffect(() => {
    if (isLoading) GlobalLoading.show();
    else GlobalLoading.hide();
  }, [isLoading]);

  // Handle auth result
  React.useEffect(() => {
    if (isAuthenticated && credentialsRef.current) {
      const creds = credentialsRef.current;
      setLastEmail(creds.email);

      if (isAvailable && !isEnabled) {
        GlobalConfirm.show({
          title: en.biometric_enable_title.replace('{biometry}', biometryLabel),
          message: en.biometric_enable_desc.replace('{biometry}', biometryLabel),
          cancelText: en.biometric_not_now,
          okText: en.biometric_enable,
          icon: 'finger-print',
          onCancel: () => navigation.navigate(ScreenName.LoginSuccess),
          onOk: async () => {
            await enableBiometric(creds.email, creds.password);
            credentialsRef.current = null;
            navigation.navigate(ScreenName.LoginSuccess);
          },
        });
      } else {
        credentialsRef.current = null;
        navigation.navigate(ScreenName.LoginSuccess);
      }
    }
  }, [isAuthenticated, navigation, isAvailable, isEnabled, biometryLabel, enableBiometric]);

  React.useEffect(() => {
    if (error) {
      GlobalError.show({ message: error });
      dispatch(clearAuthError());
    }
  }, [error, dispatch]);

  const handleEmailChange = useCallback(
    (text: string) => {
      setEmail(text);
      if (emailError) setEmailError('');
    },
    [emailError],
  );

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
      headerTitle={en.login_title}
      footerButtonTitle={en.login_submit}
      onFooterButtonPress={validateAndSubmit}
      footerButtonDisabled={!isFormFilled}
      footerButtonLoading={isLoading}
      backgroundColor={Colors.white}
      statusBarStyle="dark-content"
      scrollable
      keyboardAvoiding
    >
      <View style={styles.titleContainer}>
        <AppText variant="h2" style={styles.title}>
          {en.login_email_title}
        </AppText>
      </View>

      <LoginForm
        email={email}
        password={password}
        emailError={emailError}
        passwordError={passwordError}
        isFormFilled={isFormFilled}
        onEmailChange={handleEmailChange}
        onPasswordChange={handlePasswordChange}
        onForgotPassword={() => navigation.navigate(ScreenName.ForgotPassword)}
        onSubmit={validateAndSubmit}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  titleContainer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  title: {
    lineHeight: 36,
  },
});

export default LoginEmailScreen;
