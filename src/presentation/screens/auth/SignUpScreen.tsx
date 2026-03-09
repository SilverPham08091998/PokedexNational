// Presentation - Sign Up Screen (Social Landing)
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '@lib/hooks';
import { signInGoogleRequest, clearAuthError } from '@redux/auth/actions';
import { Colors, Spacing } from '@commons';
import { wp, moderateScale } from '@utils/responsive';
import { AppButton, AppText, ScreenContainer } from '@presentation/components';
import { AuthScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import en from '@locales/en.json';

type SignUpScreenProps = AuthScreenProps<ScreenName.SignUp>;

const SignUpScreen: React.FC<SignUpScreenProps> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { error } = useAppSelector((state) => state.auth);

  React.useEffect(() => {
    if (error) {
      dispatch(clearAuthError());
    }
  }, [error, dispatch]);

  const handleGoogleSignUp = () => {
    dispatch(signInGoogleRequest());
  };

  const handleAppleSignUp = () => {
    // TODO: Implement Apple sign-in
  };

  const handleEmailSignUp = () => {
    navigation.navigate(ScreenName.SignUpEmail);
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
        {en.signup_title}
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
      <View style={styles.contentWrapper}>
        <View style={styles.imageContainer}>
          <View style={styles.imagePlaceholder}>
            <Ionicons name="person-add-outline" size={moderateScale(80)} color={Colors.primary} />
          </View>
        </View>

        {/* Welcome text */}
        <View style={styles.content}>
          <AppText variant="h2" align="center" style={styles.welcomeTitle}>
            {en.signup_landing_title}
          </AppText>
          <AppText
            variant="bodySmall"
            color={Colors.textSecondary}
            align="center"
            style={styles.welcomeDesc}
          >
            {en.signup_landing_desc}
          </AppText>
        </View>
      </View>

      {/* Social signup buttons */}
      <View style={styles.socialContainer}>
        <AppButton
          title={en.signup_continue_apple}
          onPress={handleAppleSignUp}
          variant="outline"
          size="lg"
          leftIcon={
            <Ionicons name="logo-apple" size={moderateScale(20)} color={Colors.textPrimary} />
          }
          style={styles.socialButton}
          textStyle={styles.socialButtonText}
        />

        <AppButton
          title={en.signup_continue_google}
          onPress={handleGoogleSignUp}
          variant="outline"
          size="lg"
          leftIcon={
            <Ionicons name="logo-google" size={moderateScale(20)} color={Colors.textPrimary} />
          }
          style={styles.socialButton}
          textStyle={styles.socialButtonText}
        />

        {/* Email CTA */}
        <AppButton
          title={en.signup_continue_email}
          onPress={handleEmailSignUp}
          variant="primary"
          size="lg"
          style={styles.emailButton}
        />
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
    borderRadius: moderateScale(16),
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
    flexShrink: 0,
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
  emailButton: {
    marginTop: Spacing.xs,
  },
});

export default SignUpScreen;
