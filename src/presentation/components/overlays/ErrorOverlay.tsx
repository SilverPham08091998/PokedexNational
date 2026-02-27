// Overlay — Error Dialog
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { FadeIn, FadeOut, ZoomIn, ZoomOut } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import AppText from '../AppText';
import type { ErrorOptions } from './overlayTypes';

interface Props {
  options: ErrorOptions;
  onDismiss: (callback?: () => void) => void;
}

const ErrorOverlay: React.FC<Props> = ({ options, onDismiss }) => (
  <Animated.View
    entering={FadeIn.duration(200)}
    exiting={FadeOut.duration(150)}
    style={styles.wrapper}
    pointerEvents="box-none"
  >
    {/* Backdrop */}
    <TouchableOpacity
      style={styles.backdrop}
      activeOpacity={1}
      onPress={() => onDismiss(options.onDismiss)}
    />

    {/* Card */}
    <Animated.View
      entering={ZoomIn.duration(200).springify()}
      exiting={ZoomOut.duration(150)}
      style={styles.card}
    >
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
        style={[styles.button, styles.fullWidth]}
        onPress={() => onDismiss(options.onDismiss)}
        activeOpacity={0.7}
      >
        <AppText variant="body" color={Colors.white} style={styles.buttonText}>
          {options.buttonText ?? 'OK'}
        </AppText>
      </TouchableOpacity>
    </Animated.View>
  </Animated.View>
);

const styles = StyleSheet.create({
  wrapper: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    zIndex: 9999,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: moderateScale(20),
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
    width: '100%',
    maxWidth: moderateScale(320),
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 10,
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
    paddingVertical: moderateScale(12),
    borderRadius: moderateScale(12),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    marginTop: Spacing.xl,
  },
  fullWidth: {
    width: '100%',
  },
  buttonText: {
    fontWeight: '600',
  },
});

export default React.memo(ErrorOverlay);
