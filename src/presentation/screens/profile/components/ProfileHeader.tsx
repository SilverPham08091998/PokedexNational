// Profile — Avatar & User Info Section
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { AppText } from '@presentation/components';

interface ProfileHeaderProps {
  displayName?: string | null;
  email?: string | null;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({ displayName, email }) => (
  <View style={styles.profileSection}>
    <View style={styles.avatar}>
      <AppText variant="h1" color={Colors.white}>
        {displayName?.[0]?.toUpperCase() || email?.[0]?.toUpperCase() || '?'}
      </AppText>
    </View>
    <AppText variant="h2" style={styles.name}>
      {displayName || 'Trainer'}
    </AppText>
    <AppText variant="bodySmall" color={Colors.textSecondary}>
      {email || ''}
    </AppText>
  </View>
);

const styles = StyleSheet.create({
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
});

export default React.memo(ProfileHeader);
