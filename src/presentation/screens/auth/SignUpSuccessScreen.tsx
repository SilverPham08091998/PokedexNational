// Presentation - Sign Up Success Screen
import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '@commons';
import { wp, moderateScale } from '@utils/responsive';
import { AppButton, AppText, ScreenContainer } from '@presentation/components';
import { AuthScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import NavigationService from '@presentation/navigation/NavigationService';
import en from '@locales/en.json';

type SignUpSuccessScreenProps = AuthScreenProps<ScreenName.SignUpSuccess>;

const SignUpSuccessScreen: React.FC<SignUpSuccessScreenProps> = () => {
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
    NavigationService.reset(ScreenName.Main);
  };

  // ─── Footer ──────────────────────────────────────────
  const footerContent = (
    <View style={styles.footer}>
      <AppButton
        title={en.signup_success_continue}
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
          {en.signup_success_title}
        </AppText>

        <AppText
          variant="bodySmall"
          color={Colors.textSecondary}
          align="center"
          style={styles.description}
        >
          {en.signup_success_desc}
        </AppText>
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
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
});

export default SignUpSuccessScreen;
