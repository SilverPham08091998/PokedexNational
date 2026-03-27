import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Colors, Spacing } from '@commons';
import { hp, wp } from '@utils/responsive';
import { AppButton, AppText, ScreenContainer } from '@presentation/components';
import { userImages } from '@assets/images';
import en from '@locales/en.json';

interface WelcomeScreenProps {
  /** Called when user taps "Skip →" — go to Main without login */
  onSkip: () => void;
  /** Called when user taps "Create account" or "I already have an account" — go to Main, then Auth modal */
  onAuth: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onSkip, onAuth }) => {
  const headerContent = (
    <View style={styles.header}>
      <TouchableOpacity onPress={onSkip} style={styles.skipButton}>
        <AppText variant="bodySmall" color={Colors.textSecondary}>
          {en.skip}
        </AppText>
        <AppText variant="bodySmall" color={Colors.textSecondary}>
          {' →'}
        </AppText>
      </TouchableOpacity>
    </View>
  );

  const footerContent = (
    <View style={styles.footer}>
      <AppButton title={en.welcome_create_account} onPress={onAuth} variant="primary" size="lg" />
      <TouchableOpacity onPress={onAuth} style={styles.haveAccountButton}>
        <AppText variant="button" color={Colors.primary}>
          {en.welcome_have_account}
        </AppText>
      </TouchableOpacity>
    </View>
  );

  return (
    <ScreenContainer
      header={headerContent}
      footer={footerContent}
      backgroundColor={Colors.white}
      statusBarStyle="dark-content"
    >
      <View style={styles.contentWrapper}>
        {/* Illustration area */}
        <View style={styles.imageContainer}>
          <Image source={userImages.user3} style={styles.welcomeImage} resizeMode="contain" />
        </View>

        {/* Content */}
        <View style={styles.content}>
          <AppText variant="h2" align="center" style={styles.title}>
            {en.welcome_title}
          </AppText>

          <AppText
            variant="bodySmall"
            color={Colors.textSecondary}
            align="center"
            style={styles.description}
          >
            {en.welcome_desc}
          </AppText>
        </View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  skipButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.xs,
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
  welcomeImage: {
    width: wp(260),
    height: hp(300),
    maxHeight: wp(260),
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
  },
  title: {
    marginBottom: Spacing.sm,
  },
  description: {
    paddingHorizontal: Spacing.md,
  },
  footer: {
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  haveAccountButton: {
    marginTop: Spacing.md,
    padding: Spacing.sm,
  },
});

export default WelcomeScreen;
