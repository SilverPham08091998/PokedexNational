// Presentation - Team Slot (single slot in the 6-pokemon team grid)
import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Colors, Spacing, TypeColors } from '@commons';
import { moderateScale } from '@utils/responsive';
import { PokemonListItem } from '@domain/entities/Pokemon';

interface TeamSlotProps {
  pokemon: PokemonListItem | undefined;
  slotIndex: number;
  onPress: (pokemon: PokemonListItem) => void;
}

const SLOT_SIZE = moderateScale(90);

const TeamSlot: React.FC<TeamSlotProps> = ({ pokemon, slotIndex, onPress }) => {
  if (!pokemon) {
    return (
      <View style={styles.emptySlot}>
        <View style={styles.emptyInner} />
      </View>
    );
  }

  const primaryType = pokemon.types[0]?.name ?? 'normal';
  const bgColor = TypeColors[primaryType] ?? Colors.inputBackground;

  return (
    <Animated.View entering={FadeIn.delay(slotIndex * 80).duration(300)}>
      <Pressable
        style={[styles.filledSlot, { backgroundColor: bgColor }]}
        onPress={() => onPress(pokemon)}
      >
        <Image source={{ uri: pokemon.imageUrl }} style={styles.image} resizeMode="contain" />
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
  image: {
    width: SLOT_SIZE - Spacing.sm,
    height: SLOT_SIZE - Spacing.sm,
  },
});

export default React.memo(TeamSlot);
