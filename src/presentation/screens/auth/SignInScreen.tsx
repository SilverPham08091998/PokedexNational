// Presentation - Sign In Screen (Social Login Landing)
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '@lib/hooks';
import { signInGoogleRequest, clearAuthError, biometricSignInRequest } from '@redux/auth/actions';
import { Colors, Spacing } from '@commons';
import { wp, moderateScale } from '@utils/responsive';
import { AppButton, AppText, ScreenContainer } from '@presentation/components';
import { AuthScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import { useBiometricAuth } from '@presentation/hooks';
import en from '@locales/en.json';

type SignInScreenProps = AuthScreenProps<ScreenName.SignIn>;

const SignInScreen: React.FC<SignInScreenProps> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { error } = useAppSelector((state) => state.auth);
  const {
    isAvailable: biometricAvailable,
    isEnabled: biometricEnabled,
    hasCredentialsStored,
    biometryLabel,
    biometryIcon,
    isLoading: biometricLoading,
  } = useBiometricAuth();

  const showBiometric =
    biometricAvailable && biometricEnabled && hasCredentialsStored && !biometricLoading;

  React.useEffect(() => {
    if (error) {
      dispatch(clearAuthError());
    }
  }, [error, dispatch]);

  const handleGoogleSignIn = () => {
    dispatch(signInGoogleRequest());
  };

  const handleAppleSignIn = () => {
    // TODO: Implement Apple sign-in
  };

  const handleEmailSignIn = () => {
    navigation.navigate(ScreenName.LoginEmail);
  };

  const handleBiometricSignIn = () => {
    dispatch(biometricSignInRequest());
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

  return (
    <ScreenContainer
      header={headerContent}
      backgroundColor={Colors.white}
      statusBarStyle="dark-content"
    >
      {/* Illustration area */}
      <View style={styles.imageContainer}>
        <View style={styles.imagePlaceholder}>
          <Ionicons
            name="person-circle-outline"
            size={moderateScale(120)}
            color={Colors.lightGray}
          />
        </View>
      </View>

      {/* Welcome text */}
      <View style={styles.content}>
        <AppText variant="h2" align="center" style={styles.welcomeTitle}>
          {en.login_welcome_back}
        </AppText>
        <AppText
          variant="bodySmall"
          color={Colors.textSecondary}
          align="center"
          style={styles.welcomeDesc}
        >
          {en.login_desc}
        </AppText>
      </View>

      {/* Social login buttons */}
      <View style={styles.socialContainer}>
        <AppButton
          title={en.login_continue_apple}
          onPress={handleAppleSignIn}
          variant="outline"
          size="lg"
          leftIcon={
            <Ionicons name="logo-apple" size={moderateScale(20)} color={Colors.textPrimary} />
          }
          style={styles.socialButton}
          textStyle={styles.socialButtonText}
        />

        <AppButton
          title={en.login_continue_google}
          onPress={handleGoogleSignIn}
          variant="outline"
          size="lg"
          leftIcon={
            <Ionicons name="logo-google" size={moderateScale(20)} color={Colors.textPrimary} />
          }
          style={styles.socialButton}
          textStyle={styles.socialButtonText}
        />

        {/* Divider */}
        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <AppText variant="caption" color={Colors.textSecondary} style={styles.dividerText}>
            {en.login_or}
          </AppText>
          <View style={styles.dividerLine} />
        </View>

        {/* Email CTA */}
        <AppButton
          title={en.login_continue_email}
          onPress={handleEmailSignIn}
          variant="primary"
          size="lg"
        />

        {/* Biometric sign-in */}
        {showBiometric && (
          <TouchableOpacity
            style={styles.biometricButton}
            onPress={handleBiometricSignIn}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            activeOpacity={0.7}
          >
            <Ionicons
              name={biometryIcon as keyof typeof Ionicons.glyphMap}
              size={moderateScale(28)}
              color={Colors.primary}
            />
            <AppText variant="bodySmall" color={Colors.primary} style={styles.biometricText}>
              {en.biometric_sign_in.replace('{biometry}', biometryLabel)}
            </AppText>
          </TouchableOpacity>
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
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
  },
  imagePlaceholder: {
    width: wp(200),
    height: wp(200),
    borderRadius: wp(100),
    backgroundColor: Colors.inputBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  welcomeTitle: {
    marginBottom: Spacing.sm,
  },
  welcomeDesc: {
    paddingHorizontal: Spacing.md,
  },
  socialContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    gap: Spacing.sm + 4,
  },
  socialButton: {
    borderColor: Colors.border,
  },
  socialButtonText: {
    color: Colors.textPrimary,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.xs,
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
  },
  dividerText: {
    marginHorizontal: Spacing.md,
  },
  biometricButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
  },
  biometricText: {
    fontWeight: '600',
  },
});

export default SignInScreen;
