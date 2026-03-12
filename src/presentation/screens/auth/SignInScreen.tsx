// Presentation - Sign In Screen (Social Login Landing)
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '@lib/hooks';
import { biometricSignInRequest, clearAuthError, signInGoogleRequest } from '@redux/auth/actions';
import { Colors, Spacing } from '@commons';
import { moderateScale, wp } from '@utils/responsive';
import { AppText, ScreenContainer } from '@presentation/components';
import { AuthScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import { useBiometricAuth } from '@presentation/hooks';
import NavigationService from '@presentation/navigation/NavigationService';
import en from '@locales/en.json';
import SocialLoginSection from './SocialLoginSection';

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

  const handleGoBack = () => NavigationService.goBack();

  // ─── Header ──────────────────────────────────────────
  const headerContent = (
    <View style={styles.header}>
      <TouchableOpacity
        onPress={handleGoBack}
        style={styles.backButton}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Ionicons name="close" size={moderateScale(24)} color={Colors.textPrimary} />
      </TouchableOpacity>
      <AppText variant="h3" style={styles.headerTitle}>
        {en.login_title}
      </AppText>
      <View style={styles.headerSpacer} />
    </View>
  );

  // ─── Footer (Social login buttons) ──────────────────
  const footerContent = (
    <SocialLoginSection
      onAppleSignIn={() => {}}
      onGoogleSignIn={() => dispatch(signInGoogleRequest())}
      onEmailSignIn={() => navigation.navigate(ScreenName.LoginEmail)}
      showBiometric={showBiometric}
      biometryIcon={biometryIcon}
      biometryLabel={biometryLabel}
      onBiometricSignIn={() => dispatch(biometricSignInRequest())}
    />
  );

  return (
    <ScreenContainer
      header={headerContent}
      footer={footerContent}
      backgroundColor={Colors.white}
      statusBarStyle="dark-content"
    >
      {/* Content area — flex:1 from ScreenContainer, centered */}
      <View style={styles.contentWrapper}>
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
  contentWrapper: {
    flex: 1,
    justifyContent: 'center',
    minHeight: 0,
  },
  imageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 0,
  },
  imagePlaceholder: {
    width: wp(180),
    height: wp(180),
    borderRadius: wp(90),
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
