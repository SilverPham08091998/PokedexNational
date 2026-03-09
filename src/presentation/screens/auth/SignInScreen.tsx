// Presentation - Sign In Screen (Social Login Landing)
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '@lib/hooks';
import { signInGoogleRequest, clearAuthError, biometricSignInRequest } from '@redux/auth/actions';
import { Colors, Spacing } from '@commons';
import { wp, moderateScale } from '@utils/responsive';
import { AppText, ScreenContainer } from '@presentation/components';
import { AuthScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import { useBiometricAuth } from '@presentation/hooks';
import en from '@locales/en.json';
import SocialLoginSection from './SocialLoginSection';
import NavigationService, { navigationRef } from '@presentation/navigation/NavigationService';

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

  const handleGoBack = () => navigation.goBack();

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
      <SocialLoginSection
        onAppleSignIn={() => {}}
        onGoogleSignIn={() => dispatch(signInGoogleRequest())}
        // onEmailSignIn={() => navigation.navigate(ScreenName.LoginEmail)}
        onEmailSignIn={() => {
          NavigationService.reset(ScreenName.Main);
        }}
        showBiometric={showBiometric}
        biometryIcon={biometryIcon}
        biometryLabel={biometryLabel}
        onBiometricSignIn={() => dispatch(biometricSignInRequest())}
      />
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
});

export default SignInScreen;
