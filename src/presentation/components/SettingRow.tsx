// Presentation — Reusable SettingRow Component
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import AppText from './AppText';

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

const styles = StyleSheet.create({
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
});

export default React.memo(SettingRow);
