// PokemonDetail — Animated Stat Bar Sub-component
import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { moderateScale } from '@utils/responsive';
import { Colors } from '@commons';
import { MAX_STAT } from './constants';

interface AnimatedStatBarProps {
  value: number;
  color: string;
  delay: number;
}

const AnimatedStatBar: React.FC<AnimatedStatBarProps> = ({ value, color, delay: barDelay }) => {
  const widthProgress = useSharedValue(0);

  useEffect(() => {
    widthProgress.value = withDelay(
      barDelay,
      withTiming(Math.min(value / MAX_STAT, 1), {
        duration: 800,
        easing: Easing.out(Easing.cubic),
      }),
    );
  }, [value, barDelay, widthProgress]);

  const barStyle = useAnimatedStyle(() => ({
    width: `${widthProgress.value * 100}%`,
    backgroundColor: color,
  }));

  return (
    <View style={styles.statBarBg}>
      <Animated.View style={[styles.statBarFill, barStyle]} />
    </View>
  );
};

const styles = StyleSheet.create({
  statBarBg: {
    flex: 1,
    height: moderateScale(8),
    borderRadius: moderateScale(4),
    backgroundColor: Colors.inputBackground,
    overflow: 'hidden',
  },
  statBarFill: {
    height: '100%',
    borderRadius: moderateScale(4),
  },
});

export default React.memo(AnimatedStatBar);
