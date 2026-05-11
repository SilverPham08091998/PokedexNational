import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Pressable } from 'react-native';
import { Colors, Spacing, TypeColors } from '@commons';
import { moderateScale } from '@utils/responsive';
import { PokemonListItem } from '@domain/entities/Pokemon';
import { TeamSlot as TeamSlotData } from '@domain/entities/TeamSlot';
import AppText from './AppText';

interface TeamSlotProps {
  pokemon: PokemonListItem | undefined;
  slot: TeamSlotData | undefined;
  slotIndex: number;
  onPress: () => void;
}

const SLOT_SIZE = moderateScale(90);

const TeamSlot: React.FC<TeamSlotProps> = ({ pokemon, slot, slotIndex, onPress }) => {
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(1.12, { damping: 10, stiffness: 200 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 12, stiffness: 200 });
  };

  if (!pokemon) {
    return (
      <View style={styles.emptySlot}>
        <View style={styles.emptyInner} />
      </View>
    );
  }

  const primaryType = pokemon.types[0]?.name ?? 'normal';
  const bgColor = TypeColors[primaryType] ?? Colors.inputBackground;
  const moveCount = slot?.moves.length ?? 0;
  const hasItem = !!slot?.heldItem;

  return (
    <Animated.View entering={FadeIn.delay(slotIndex * 80).duration(300)} style={animStyle}>
      <Pressable
        style={[styles.filledSlot, { backgroundColor: bgColor }]}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <Image source={{ uri: pokemon.imageUrl }} style={styles.image} resizeMode="contain" />
        <View style={styles.badges}>
          {hasItem && (
            <View style={styles.badge}>
              <AppText variant="caption" style={styles.badgeText}>I</AppText>
            </View>
          )}
          {moveCount > 0 && (
            <View style={styles.badge}>
              <AppText variant="caption" style={styles.badgeText}>{moveCount}</AppText>
            </View>
          )}
        </View>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  emptySlot: {
    width: SLOT_SIZE,
    height: SLOT_SIZE,
    borderRadius: moderateScale(12),
    backgroundColor: Colors.inputBackground,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.border,
    borderStyle: 'dashed',
  },
  emptyInner: {
    width: moderateScale(24),
    height: moderateScale(24),
    borderRadius: moderateScale(12),
    backgroundColor: Colors.lightGray,
  },
  filledSlot: {
    width: SLOT_SIZE,
    height: SLOT_SIZE,
    borderRadius: moderateScale(12),
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  image: { width: SLOT_SIZE - Spacing.sm, height: SLOT_SIZE - Spacing.sm },
  badges: {
    position: 'absolute',
    bottom: Spacing.xs,
    right: Spacing.xs,
    flexDirection: 'row',
    gap: 2,
  },
  badge: {
    backgroundColor: 'rgba(0,0,0,0.45)',
    borderRadius: moderateScale(4),
    paddingHorizontal: 3,
    paddingVertical: 1,
  },
  badgeText: { color: Colors.white, fontSize: moderateScale(9) },
});

export default React.memo(TeamSlot);
