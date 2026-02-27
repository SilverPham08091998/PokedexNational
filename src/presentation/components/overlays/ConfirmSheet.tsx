// Overlay — Confirm BottomSheet Content
// Renders inside BottomSheetManager as a confirm dialog.
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import AppText from '../AppText';
import type { ConfirmOptions } from './overlayTypes';

interface Props {
  options: ConfirmOptions;
  onDismiss: (callback?: () => void) => void;
}

const ConfirmSheet: React.FC<Props> = ({ options, onDismiss }) => (
  <View style={styles.container}>
    {options.icon && (
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: (options.iconColor ?? Colors.primary) + '15' },
        ]}
      >
        <Ionicons
          name={options.icon}
          size={moderateScale(32)}
          color={options.iconColor ?? Colors.primary}
        />
      </View>
    )}

    <AppText variant="h3" align="center" style={styles.title}>
      {options.title}
    </AppText>

    {options.message && (
      <AppText variant="body" color={Colors.textSecondary} align="center" style={styles.message}>
        {options.message}
      </AppText>
    )}

    <View style={styles.buttonRow}>
      {options.cancelText !== undefined && (
        <TouchableOpacity
          style={[styles.button, styles.cancelButton]}
          onPress={() => onDismiss(options.onCancel)}
          activeOpacity={0.7}
        >
          <AppText variant="body" color={Colors.textSecondary} style={styles.buttonText}>
            {options.cancelText ?? 'Cancel'}
          </AppText>
        </TouchableOpacity>
      )}
      <TouchableOpacity
        style={[
          styles.button,
          styles.okButton,
          options.destructive && styles.destructiveButton,
          !options.cancelText && styles.fullWidth,
        ]}
        onPress={() => onDismiss(options.onOk)}
        activeOpacity={0.7}
      >
        <AppText variant="body" color={Colors.white} style={styles.buttonText}>
          {options.okText ?? 'OK'}
        </AppText>
      </TouchableOpacity>
    </View>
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
  buttonRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.xl,
    width: '100%',
  },
  button: {
    flex: 1,
    paddingVertical: moderateScale(14),
    borderRadius: moderateScale(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    backgroundColor: Colors.inputBackground,
  },
  okButton: {
    backgroundColor: Colors.primary,
  },
  destructiveButton: {
    backgroundColor: Colors.error,
  },
  fullWidth: {
    flex: 1,
  },
  buttonText: {
    fontWeight: '600',
  },
});

export default React.memo(ConfirmSheet);
