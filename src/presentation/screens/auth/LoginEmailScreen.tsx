// Presentation - Login Email Screen (Email + Password Form)
import React, { useState, useMemo, useCallback, useRef } from 'react';
import { View, StyleSheet, TouchableOpacity, Modal, ActivityIndicator, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '@lib/hooks';
import { signInRequest, clearAuthError } from '@redux/auth/actions';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { AppButton, AppInput, AppText, ScreenContainer } from '@presentation/components';
import { AuthScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import { isValidEmail, isValidPassword } from '@utils/validation';
import { useBiometricAuth } from '@presentation/hooks';
import { setLastEmail } from '@infrastructure/storage';
import en from '@locales/en.json';

type LoginEmailScreenProps = AuthScreenProps<ScreenName.LoginEmail>;

const LoginEmailScreen: React.FC<LoginEmailScreenProps> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const dispatch = useAppDispatch();
  const { isLoading, error, isAuthenticated } = useAppSelector((state) => state.auth);

  const { isAvailable, isEnabled, biometryLabel, enableBiometric } = useBiometricAuth();

  // Keep a ref to the credentials so we can offer biometric after auth
  const credentialsRef = useRef<{ email: string; password: string } | null>(null);

  // ─── Form validation ─────────────────────────────────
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

  // ─── Handle auth result ──────────────────────────────
  React.useEffect(() => {
    if (isAuthenticated && credentialsRef.current) {
      const creds = credentialsRef.current;
      setLastEmail(creds.email);

      // If biometric is available but NOT yet enabled, offer enrollment
      if (isAvailable && !isEnabled) {
        Alert.alert(
          en.biometric_enable_title.replace('{biometry}', biometryLabel),
          en.biometric_enable_desc.replace('{biometry}', biometryLabel),
          [
            {
              text: en.biometric_not_now,
              style: 'cancel',
              onPress: () => navigation.navigate(ScreenName.LoginSuccess),
            },
            {
              text: en.biometric_enable,
              onPress: async () => {
                await enableBiometric(creds.email, creds.password);
                credentialsRef.current = null;
                navigation.navigate(ScreenName.LoginSuccess);
              },
            },
          ],
        );
      } else {
        credentialsRef.current = null;
        navigation.navigate(ScreenName.LoginSuccess);
      }
    }
  }, [isAuthenticated, navigation, isAvailable, isEnabled, biometryLabel, enableBiometric]);

  React.useEffect(() => {
    if (error) {
      Alert.alert('Error', error);
      dispatch(clearAuthError());
    }
  }, [error, dispatch]);

  // ─── Clear field errors on typing ────────────────────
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

  const handleForgotPassword = () => {
    navigation.navigate(ScreenName.ForgotPassword);
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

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
        {en.login_title}
      </AppText>
      <View style={styles.headerSpacer} />
    </View>
  );

  // ─── Footer ──────────────────────────────────────────
  const footerContent = (
    <View style={styles.footer}>
      <AppButton
        title={en.login_submit}
        onPress={validateAndSubmit}
        variant="primary"
        size="lg"
        disabled={!isFormFilled}
        loading={isLoading}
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
          {en.login_email_title}
        </AppText>
      </View>

      {/* Form */}
      <View style={styles.formContainer}>
        <AppInput
          placeholder={en.login_email_placeholder}
          value={email}
          onChangeText={handleEmailChange}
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
          onChangeText={handlePasswordChange}
          error={passwordError || undefined}
          isPassword
          autoCapitalize="none"
          autoComplete="password"
          textContentType="password"
          returnKeyType="done"
          leftIcon="lock-closed-outline"
          onSubmitEditing={isFormFilled ? validateAndSubmit : undefined}
        />

        <TouchableOpacity
          onPress={handleForgotPassword}
          style={styles.forgotButton}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <AppText variant="bodySmall" color={Colors.secondary}>
            {en.login_forgot_password}
          </AppText>
        </TouchableOpacity>
      </View>

      {/* Loading overlay */}
      <Modal visible={isLoading} transparent animationType="fade">
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={Colors.white} />
        </View>
      </Modal>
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
  },
  title: {
    lineHeight: 36,
  },
  formContainer: {
    paddingHorizontal: Spacing.lg,
  },
  forgotButton: {
    alignSelf: 'flex-end',
    marginTop: -Spacing.sm,
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  loadingOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default LoginEmailScreen;
