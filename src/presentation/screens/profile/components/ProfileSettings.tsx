// Profile — Settings Sections (Personal Info, Security, Sign Out)
import React from 'react';
import { StyleSheet, Switch, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { AppText, SettingRow } from '@presentation/components';
import en from '@locales/en.json';

interface ProfileSettingsProps {
  onChangeName: () => void;
  onConfirmEmail: () => void;
  onChangePassword: () => void;
  onSignOut: () => void;
  /** Biometric support */
  biometricAvailable: boolean;
  biometricEnabled: boolean;
  biometryLabel: string;
  biometryIcon: string;
  onToggleBiometric: (value: boolean) => void;
  /** Show Welcome on next launch */
  showWelcomeEnabled: boolean;
  onToggleShowWelcome: (value: boolean) => void;
}

const ProfileSettings: React.FC<ProfileSettingsProps> = ({
  onChangeName,
  onConfirmEmail,
  onChangePassword,
  onSignOut,
  biometricAvailable,
  biometricEnabled,
  biometryLabel,
  biometryIcon,
  onToggleBiometric,
  showWelcomeEnabled,
  onToggleShowWelcome,
}) => (
  <>
    {/* ── Personal Information ────────────────────────── */}
    <View style={styles.section}>
      <AppText variant="caption" color={Colors.textSecondary} style={styles.sectionTitle}>
        {en.profile_personal_info}
      </AppText>
      <View style={styles.card}>
        <SettingRow icon="person-outline" label={en.profile_change_name} onPress={onChangeName} />
        <View style={styles.divider} />
        <SettingRow icon="mail-outline" label={en.profile_confirm_email} onPress={onConfirmEmail} />
        <View style={styles.divider} />
        <SettingRow
          icon="lock-closed-outline"
          label={en.profile_change_password}
          onPress={onChangePassword}
        />
      </View>
    </View>

    {/* ── Security ────────────────────────────────────── */}
    {biometricAvailable && (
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
                value={biometricEnabled}
                onValueChange={onToggleBiometric}
                trackColor={{ false: Colors.lightGray, true: Colors.primary }}
                thumbColor={Colors.white}
              />
            }
          />
        </View>
      </View>
    )}

    {/* ── App Settings ────────────────────────────────── */}
    <View style={styles.section}>
      <AppText variant="caption" color={Colors.textSecondary} style={styles.sectionTitle}>
        {en.profile_app_settings}
      </AppText>
      <View style={styles.card}>
        <SettingRow
          icon="hand-left-outline"
          label={en.profile_show_welcome}
          trailing={
            <Switch
              value={showWelcomeEnabled}
              onValueChange={onToggleShowWelcome}
              trackColor={{ false: Colors.lightGray, true: Colors.primary }}
              thumbColor={Colors.white}
            />
          }
        />
      </View>
    </View>

    {/* ── Sign Out ────────────────────────────────────── */}
    <View style={styles.section}>
      <View style={styles.card}>
        <SettingRow
          icon="log-out-outline"
          label={en.profile_sign_out}
          onPress={onSignOut}
          destructive
        />
      </View>
    </View>
  </>
);

const styles = StyleSheet.create({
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

export default React.memo(ProfileSettings);
