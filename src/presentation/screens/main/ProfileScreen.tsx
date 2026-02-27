// Presentation - Profile Screen (Main profile with settings menu)
import React, { useCallback } from 'react';
import { View, StyleSheet, TouchableOpacity, Switch, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '@lib/hooks';
import { signOutRequest } from '@redux/auth/actions';
import { Colors, Typography, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { AppText, ScreenContainer } from '@presentation/components';
import { ProfileStackScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import { useBiometricAuth } from '@presentation/hooks';
import en from '@locales/en.json';

type Props = ProfileStackScreenProps<ScreenName.ProfileMain>;

// ─── Reusable settings row ────────────────────────────
interface SettingRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress?: () => void;
  trailing?: React.ReactNode;
  destructive?: boolean;
}

const SettingRow: React.FC<SettingRowProps> = ({ icon, label, onPress, trailing, destructive }) => (
  <TouchableOpacity
    style={styles.settingRow}
    onPress={onPress}
    disabled={!onPress && !trailing}
    activeOpacity={0.6}
  >
    <View style={styles.settingLeft}>
      <View style={[styles.settingIconContainer, destructive && styles.settingIconDestructive]}>
        <Ionicons
          name={icon}
          size={moderateScale(18)}
          color={destructive ? Colors.error : Colors.textPrimary}
        />
      </View>
      <AppText variant="body" color={destructive ? Colors.error : Colors.textPrimary}>
        {label}
      </AppText>
    </View>
    {trailing || <Ionicons name="chevron-forward" size={moderateScale(18)} color={Colors.gray} />}
  </TouchableOpacity>
);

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
    Alert.alert(en.profile_sign_out, en.profile_sign_out_confirm, [
      { text: en.profile_sign_out_cancel, style: 'cancel' },
      {
        text: en.profile_sign_out,
        style: 'destructive',
        onPress: () => dispatch(signOutRequest()),
      },
    ]);
  };

  const handleToggleBiometric = useCallback(
    async (value: boolean) => {
      if (value) {
        Alert.alert(
          en.biometric_enable_title.replace('{biometry}', biometryLabel),
          en.biometric_enable_desc.replace('{biometry}', biometryLabel),
          [
            { text: en.biometric_not_now, style: 'cancel' },
            {
              text: en.biometric_enable,
              onPress: async () => {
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
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm + moderateScale(2),
    paddingHorizontal: Spacing.md,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: Spacing.md,
  },
  settingIconContainer: {
    width: moderateScale(32),
    height: moderateScale(32),
    borderRadius: moderateScale(8),
    backgroundColor: Colors.inputBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingIconDestructive: {
    backgroundColor: '#FFF0F0',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
    marginLeft: moderateScale(60),
  },
});

export default ProfileScreen;
