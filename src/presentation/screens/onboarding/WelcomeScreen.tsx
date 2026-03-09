import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Spacing } from '@commons';
import { wp, hp, moderateScale } from '@utils/responsive';
import { AppButton, AppText, ScreenContainer } from '@presentation/components';
import { AuthScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import en from '@locales/en.json';

type WelcomeScreenProps = AuthScreenProps<ScreenName.Welcome>;

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  const handleSkip = () => {
    navigation.navigate(ScreenName.SignIn);
  };

  const handleCreateAccount = () => {
    navigation.navigate(ScreenName.SignUp);
  };

  const handleHaveAccount = () => {
    navigation.navigate(ScreenName.SignIn);
  };

  const headerContent = (
    <View style={styles.header}>
      <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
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
      <AppButton
        title={en.welcome_create_account}
        onPress={handleCreateAccount}
        variant="primary"
        size="lg"
      />
      <TouchableOpacity onPress={handleHaveAccount} style={styles.haveAccountButton}>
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
          <View style={styles.imagePlaceholder} />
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
  imagePlaceholder: {
    width: wp(240),
    height: hp(280),
    maxHeight: wp(220),
    borderRadius: moderateScale(16),
    backgroundColor: Colors.lightGray,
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
