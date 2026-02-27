// Presentation - Profile Screen
import React, { useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '@lib/hooks';
import { signOutRequest } from '@redux/auth/actions';
import { Colors, Typography, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { AppText, ScreenContainer } from '@presentation/components';
import { MainTabScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import { useBiometricAuth } from '@presentation/hooks';
import en from '@locales/en.json';

type ProfileScreenProps = MainTabScreenProps<ScreenName.Profile>;

const ProfileScreen: React.FC<ProfileScreenProps> = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { isAvailable, isEnabled, biometryLabel, biometryIcon, enableBiometric, disableBiometric } =
    useBiometricAuth();

  const handleSignOut = () => {
    dispatch(signOutRequest());
  };

  const handleToggleBiometric = useCallback(
    async (value: boolean) => {
      if (value) {
        // Need the user's current credentials to store them
        // In a real app you'd prompt for password or re-authenticate
        Alert.alert(
          en.biometric_enable_title.replace('{biometry}', biometryLabel),
          en.biometric_enable_desc.replace('{biometry}', biometryLabel),
          [
            { text: en.biometric_not_now, style: 'cancel' },
            {
              text: en.biometric_enable,
              onPress: async () => {
                // For enabling from profile, we use the stored email
                // In production, prompt for password re-entry
                if (user?.email) {
                  const success = await enableBiometric(user.email, '');
                  if (!success) {
                    Alert.alert('Error', en.biometric_error);
                  }
                }
              },
            },
          ],
        );
      } else {
        await disableBiometric();
      }
    },
    [biometryLabel, enableBiometric, disableBiometric, user],
  );

  const footerContent = (
    <View style={styles.footerContainer}>
      <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
        <Text style={styles.signOutText}>{en.sign_out}</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <ScreenContainer footer={footerContent} contentStyle={styles.content}>
      <View style={styles.profileSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.displayName?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || '?'}
          </Text>
        </View>
        <Text style={styles.name}>{user?.displayName || 'Trainer'}</Text>
        <Text style={styles.email}>{user?.email || ''}</Text>
      </View>

      {/* Biometric setting */}
      {isAvailable && (
        <View style={styles.settingsSection}>
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons
                name={biometryIcon as keyof typeof Ionicons.glyphMap}
                size={moderateScale(22)}
                color={Colors.textPrimary}
              />
              <View style={styles.settingTextContainer}>
                <AppText variant="body">
                  {en.biometric_setting_label.replace('{biometry}', biometryLabel)}
                </AppText>
                <AppText variant="caption" color={Colors.textSecondary}>
                  {en.biometric_setting_desc.replace('{biometry}', biometryLabel)}
                </AppText>
              </View>
            </View>
            <Switch
              value={isEnabled}
              onValueChange={handleToggleBiometric}
              trackColor={{ false: Colors.lightGray, true: Colors.primary }}
              thumbColor={Colors.white}
            />
          </View>
        </View>
      )}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  content: {
    padding: Spacing.lg,
  },
  profileSection: {
    alignItems: 'center',
    marginTop: Spacing.xxl,
    marginBottom: Spacing.xl,
  },
  avatar: {
    width: moderateScale(80),
    height: moderateScale(80),
    borderRadius: moderateScale(40),
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  avatarText: {
    ...Typography.h1,
    color: Colors.white,
  },
  name: {
    ...Typography.h2,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  email: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  settingsSection: {
    marginTop: Spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
    paddingTop: Spacing.lg,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: Spacing.md,
  },
  settingTextContainer: {
    flex: 1,
  },
  footerContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  signOutButton: {
    backgroundColor: Colors.error,
    borderRadius: moderateScale(12),
    padding: Spacing.md,
    alignItems: 'center',
  },
  signOutText: {
    ...Typography.button,
    color: Colors.white,
  },
});

export default ProfileScreen;
