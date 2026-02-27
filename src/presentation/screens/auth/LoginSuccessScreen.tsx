// Presentation - Login Success Screen (Welcome Back)
import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppSelector } from '@lib/hooks';
import { Colors, Spacing } from '@commons';
import { wp, moderateScale } from '@utils/responsive';
import { AppButton, AppText, ScreenContainer } from '@presentation/components';
import { AuthScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import NavigationService from '@presentation/navigation/NavigationService';
import en from '@locales/en.json';

type LoginSuccessScreenProps = AuthScreenProps<ScreenName.LoginSuccess>;

const LoginSuccessScreen: React.FC<LoginSuccessScreenProps> = () => {
  const { user } = useAppSelector((state) => state.auth);

  // ─── Entrance animation ──────────────────────────────
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, scaleAnim, slideAnim]);

  const handleContinue = () => {
    // Reset the entire navigation and go to Main
    NavigationService.reset(ScreenName.Main);
  };

  // ─── Footer ──────────────────────────────────────────
  const footerContent = (
    <View style={styles.footer}>
      <AppButton
        title={en.login_success_continue}
        onPress={handleContinue}
        variant="primary"
        size="lg"
      />
    </View>
  );

  return (
    <ScreenContainer
      footer={footerContent}
      backgroundColor={Colors.white}
      statusBarStyle="dark-content"
    >
      {/* Illustration */}
      <Animated.View
        style={[
          styles.imageContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <View style={styles.imagePlaceholder}>
          <Ionicons name="people-outline" size={moderateScale(100)} color={Colors.primary} />
        </View>
      </Animated.View>

      {/* Content */}
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <AppText variant="h2" align="center" style={styles.title}>
          {en.login_success_title}
        </AppText>

        <AppText
          variant="bodySmall"
          color={Colors.textSecondary}
          align="center"
          style={styles.description}
        >
          {en.login_success_desc}
        </AppText>

        {user?.displayName && (
          <View style={styles.userBadge}>
            <Ionicons name="person" size={moderateScale(16)} color={Colors.primary} />
            <AppText variant="bodySmall" color={Colors.primary} style={styles.userName}>
              {user.displayName}
            </AppText>
          </View>
        )}
      </Animated.View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePlaceholder: {
    width: wp(260),
    height: wp(220),
    borderRadius: moderateScale(16),
    backgroundColor: Colors.inputBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  title: {
    marginBottom: Spacing.sm,
  },
  description: {
    paddingHorizontal: Spacing.md,
  },
  userBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: moderateScale(20),
    backgroundColor: Colors.inputBackground,
  },
  userName: {
    marginLeft: Spacing.xs,
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
});

export default LoginSuccessScreen;
