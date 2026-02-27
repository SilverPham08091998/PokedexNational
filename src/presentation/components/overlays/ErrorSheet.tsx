// Overlay — Error BottomSheet Content
// Renders inside BottomSheetManager as an error dialog.
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import AppText from '../AppText';
import type { ErrorOptions } from './overlayTypes';

interface Props {
  options: ErrorOptions;
  onDismiss: (callback?: () => void) => void;
}

const ErrorSheet: React.FC<Props> = ({ options, onDismiss }) => (
  <View style={styles.container}>
    <View style={[styles.iconCircle, { backgroundColor: Colors.error + '15' }]}>
      <Ionicons name="alert-circle" size={moderateScale(32)} color={Colors.error} />
    </View>

    <AppText variant="h3" align="center" style={styles.title}>
      {options.title ?? 'Error'}
    </AppText>

    <AppText variant="body" color={Colors.textSecondary} align="center" style={styles.message}>
      {options.message}
    </AppText>

    <TouchableOpacity
      style={styles.button}
      onPress={() => onDismiss(options.onDismiss)}
      activeOpacity={0.7}
    >
      <AppText variant="body" color={Colors.white} style={styles.buttonText}>
        {options.buttonText ?? 'OK'}
      </AppText>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  iconCircle: {
    width: moderateScale(60),
    height: moderateScale(60),
    borderRadius: moderateScale(30),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  title: {
    fontWeight: '700',
  },
  message: {
    marginTop: Spacing.sm,
    lineHeight: moderateScale(20),
  },
  button: {
    paddingVertical: moderateScale(14),
    borderRadius: moderateScale(12),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    marginTop: Spacing.xl,
    width: '100%',
  },
  buttonText: {
    fontWeight: '600',
  },
});

export default React.memo(ErrorSheet);
