// Presentation - Profile Screen (Main profile with settings menu)
import React, { useCallback } from 'react';
import { View, StyleSheet, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '@lib/hooks';
import { signOutRequest } from '@redux/auth/actions';
import { Colors, Typography, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import {
  AppText,
  ScreenContainer,
  SettingRow,
  GlobalConfirm,
  GlobalError,
} from '@presentation/components';
import { ProfileStackScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import { useBiometricAuth } from '@presentation/hooks';
import en from '@locales/en.json';

type Props = ProfileStackScreenProps<ScreenName.ProfileMain>;

const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { isAvailable, isEnabled, biometryLabel, biometryIcon, enableBiometric, disableBiometric } =
    useBiometricAuth();

  // ─── Navigation handlers ─────────────────────────────
  const handleChangeName = () => navigation.navigate(ScreenName.ChangeName);
  const handleChangePassword = () => navigation.navigate(ScreenName.ChangePassword);
  const handleConfirmEmail = () => navigation.navigate(ScreenName.ConfirmEmail);

  const handleSignOut = () => {
    GlobalConfirm.show({
      title: en.profile_sign_out,
      message: en.profile_sign_out_confirm,
      cancelText: en.profile_sign_out_cancel,
      okText: en.profile_sign_out,
      destructive: true,
      icon: 'log-out-outline',
      onOk: () => dispatch(signOutRequest()),
    });
  };

  const handleToggleBiometric = useCallback(
    async (value: boolean) => {
      if (value) {
        GlobalConfirm.show({
          title: en.biometric_enable_title.replace('{biometry}', biometryLabel),
          message: en.biometric_enable_desc.replace('{biometry}', biometryLabel),
          cancelText: en.biometric_not_now,
          okText: en.biometric_enable,
          icon: biometryIcon as keyof typeof Ionicons.glyphMap,
          onOk: async () => {
            if (user?.email) {
              const success = await enableBiometric(user.email, '');
              if (!success) {
                GlobalError.show({ message: en.biometric_error });
              }
            }
          },
        });
      } else {
        await disableBiometric();
      }
    },
    [biometryLabel, biometryIcon, enableBiometric, disableBiometric, user],
  );

  return (
    <ScreenContainer
      backgroundColor={Colors.background}
      statusBarStyle="dark-content"
      scrollable
      contentStyle={styles.content}
    >
      {/* ── Avatar & user info ──────────────────────────── */}
      <View style={styles.profileSection}>
        <View style={styles.avatar}>
          <AppText variant="h1" color={Colors.white}>
            {user?.displayName?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || '?'}
          </AppText>
        </View>
        <AppText variant="h2" style={styles.name}>
          {user?.displayName || 'Trainer'}
        </AppText>
        <AppText variant="bodySmall" color={Colors.textSecondary}>
          {user?.email || ''}
        </AppText>
      </View>

      {/* ── Personal Information ────────────────────────── */}
      <View style={styles.section}>
        <AppText variant="caption" color={Colors.textSecondary} style={styles.sectionTitle}>
          {en.profile_personal_info}
        </AppText>
        <View style={styles.card}>
          <SettingRow
            icon="person-outline"
            label={en.profile_change_name}
            onPress={handleChangeName}
          />
          <View style={styles.divider} />
          <SettingRow
            icon="mail-outline"
            label={en.profile_confirm_email}
            onPress={handleConfirmEmail}
          />
          <View style={styles.divider} />
          <SettingRow
            icon="lock-closed-outline"
            label={en.profile_change_password}
            onPress={handleChangePassword}
          />
        </View>
      </View>

      {/* ── Security ────────────────────────────────────── */}
      {isAvailable && (
        <View style={styles.section}>
          <AppText variant="caption" color={Colors.textSecondary} style={styles.sectionTitle}>
            {en.profile_security}
          </AppText>
          <View style={styles.card}>
            <SettingRow
              icon={biometryIcon as keyof typeof Ionicons.glyphMap}
              label={en.biometric_setting_label.replace('{biometry}', biometryLabel)}
              trailing={
                <Switch
                  value={isEnabled}
                  onValueChange={handleToggleBiometric}
                  trackColor={{ false: Colors.lightGray, true: Colors.primary }}
                  thumbColor={Colors.white}
                />
              }
            />
          </View>
        </View>
      )}

      {/* ── Sign Out ────────────────────────────────────── */}
      <View style={styles.section}>
        <View style={styles.card}>
          <SettingRow
            icon="log-out-outline"
            label={en.profile_sign_out}
            onPress={handleSignOut}
            destructive
          />
        </View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  profileSection: {
    alignItems: 'center',
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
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
  name: {
    ...Typography.h2,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  section: {
    marginTop: Spacing.md,
  },
  sectionTitle: {
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.sm,
    paddingHorizontal: Spacing.xs,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: moderateScale(12),
    overflow: 'hidden',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
    marginLeft: moderateScale(60),
  },
});

export default ProfileScreen;
