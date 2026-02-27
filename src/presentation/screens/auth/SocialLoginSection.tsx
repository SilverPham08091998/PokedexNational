// Auth — Social Login Buttons Section
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { AppButton, AppText } from '@presentation/components';
import en from '@locales/en.json';

interface SocialLoginSectionProps {
  onAppleSignIn: () => void;
  onGoogleSignIn: () => void;
  onEmailSignIn: () => void;
  /** Show biometric login option */
  showBiometric?: boolean;
  biometryIcon?: string;
  biometryLabel?: string;
  onBiometricSignIn?: () => void;
}

const SocialLoginSection: React.FC<SocialLoginSectionProps> = ({
  onAppleSignIn,
  onGoogleSignIn,
  onEmailSignIn,
  showBiometric = false,
  biometryIcon,
  biometryLabel,
  onBiometricSignIn,
}) => (
  <View style={styles.socialContainer}>
    <AppButton
      title={en.login_continue_apple}
      onPress={onAppleSignIn}
      variant="outline"
      size="lg"
      leftIcon={<Ionicons name="logo-apple" size={moderateScale(20)} color={Colors.textPrimary} />}
      style={styles.socialButton}
      textStyle={styles.socialButtonText}
    />

    <AppButton
      title={en.login_continue_google}
      onPress={onGoogleSignIn}
      variant="outline"
      size="lg"
      leftIcon={<Ionicons name="logo-google" size={moderateScale(20)} color={Colors.textPrimary} />}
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
      onPress={onEmailSignIn}
      variant="primary"
      size="lg"
    />

    {/* Biometric sign-in */}
    {showBiometric && (
      <TouchableOpacity
        style={styles.biometricButton}
        onPress={onBiometricSignIn}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        activeOpacity={0.7}
      >
        <Ionicons
          name={(biometryIcon ?? 'finger-print') as keyof typeof Ionicons.glyphMap}
          size={moderateScale(28)}
          color={Colors.primary}
        />
        <AppText variant="bodySmall" color={Colors.primary} style={styles.biometricText}>
          {en.biometric_sign_in.replace('{biometry}', biometryLabel ?? '')}
        </AppText>
      </TouchableOpacity>
    )}
  </View>
);

const styles = StyleSheet.create({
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

export default React.memo(SocialLoginSection);
