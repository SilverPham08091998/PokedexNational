// Overlay — Loading Dialog
import React from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import AppText from '../AppText';
import type { LoadingOptions } from './overlayTypes';

interface Props {
  options: LoadingOptions;
}

const LoadingOverlay: React.FC<Props> = ({ options }) => (
  <Animated.View
    entering={FadeIn.duration(200)}
    exiting={FadeOut.duration(150)}
    style={styles.wrapper}
    pointerEvents="box-none"
  >
    {/* Backdrop */}
    <View style={styles.backdrop} />

    {/* Card */}
    <View style={styles.card}>
      <ActivityIndicator size="large" color={Colors.primary} />
      <AppText variant="body" color={Colors.textSecondary} style={styles.text}>
        {options.message ?? 'Loading…'}
      </AppText>
    </View>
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
    paddingVertical: Spacing.xl,
    width: '100%',
    maxWidth: moderateScale(320),
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 10,
  },
  text: {
    marginTop: Spacing.md,
  },
});

export default React.memo(LoadingOverlay);
