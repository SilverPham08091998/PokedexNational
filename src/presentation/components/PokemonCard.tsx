// Presentation - Pokémon Card Component
import React, { useCallback } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors, formatPokemonId, formatPokemonName, Spacing, TypeColors } from '@commons';
import { moderateScale, wp } from '@utils/responsive';
import { PokemonListItem } from '@domain/entities/Pokemon';
import AppText from './AppText';
import TypeBadge from './TypeBadge';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface PokemonCardProps {
  pokemon: PokemonListItem;
  isFavorite: boolean;
  onPress: (id: number) => void;
  onToggleFavorite: (id: number) => void;
  onLongPress?: (pokemon: PokemonListItem) => void;
  /** Index in list for staggered entrance animation */
  index?: number;
}

const CARD_WIDTH = (wp(375) - Spacing.lg * 2 - Spacing.sm) / 2;

const PokemonCard: React.FC<PokemonCardProps> = ({
  pokemon,
  isFavorite,
  onPress,
  onToggleFavorite,
  onLongPress,
  index = 0,
}) => {
  const primaryType = pokemon.types[0]?.name ?? 'normal';
  const bgColor = TypeColors[primaryType] ?? Colors.inputBackground;

  const cardScale = useSharedValue(1);
  const heartScale = useSharedValue(1);

  const cardAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cardScale.value }],
  }));

  const heartAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
  }));

  const handlePressIn = useCallback(() => {
    cardScale.value = withSpring(0.95, { damping: 15, stiffness: 400 });
  }, [cardScale]);

  const handlePressOut = useCallback(() => {
    cardScale.value = withSpring(1, { damping: 12, stiffness: 300 });
  }, [cardScale]);

  const handleToggleFav = useCallback(() => {
    heartScale.value = withSpring(1.3, { damping: 8, stiffness: 500 }, () => {
      heartScale.value = withSpring(1, { damping: 10, stiffness: 300 });
    });
    onToggleFavorite(pokemon.id);
  }, [heartScale, onToggleFavorite, pokemon.id]);

  const handleLongPress = useCallback(() => {
    onLongPress?.(pokemon);
  }, [onLongPress, pokemon]);

  // Stagger delay: cap at 200ms per card, max 10 items
  const delay = Math.min(index, 10) * 50;

  return (
    <AnimatedPressable
      entering={FadeInDown.delay(delay).duration(400).springify().damping(14)}
      style={[styles.card, { backgroundColor: bgColor }, cardAnimStyle]}
      onPress={() => onPress(pokemon.id)}
      onLongPress={onLongPress ? handleLongPress : undefined}
      delayLongPress={400}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      {/* Favorite button */}
      <AnimatedPressable
        style={[styles.favoriteButton, heartAnimStyle]}
        onPress={handleToggleFav}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Ionicons
          name={isFavorite ? 'heart' : 'heart-outline'}
          size={moderateScale(18)}
          color={isFavorite ? Colors.error : Colors.gray}
        />
      </AnimatedPressable>

      {/* Pokémon image */}
      <Image source={{ uri: pokemon.imageUrl }} style={styles.image} resizeMode="contain" />

      {/* Info */}
      <View style={styles.info}>
        <AppText variant="caption" color={Colors.textSecondary}>
          {formatPokemonId(pokemon.id)}
        </AppText>
        <AppText variant="bodySmall" style={styles.name} numberOfLines={1}>
          {formatPokemonName(pokemon.name)}
        </AppText>
        <View style={styles.types}>
          {pokemon.types.map((t) => (
            <TypeBadge key={t.name} type={t.name} size="sm" />
          ))}
        </View>
      </View>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    borderRadius: moderateScale(16),
    padding: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  favoriteButton: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    zIndex: 10,
  },
  image: {
    width: CARD_WIDTH - Spacing.sm * 2,
    height: CARD_WIDTH - Spacing.sm * 2,
    alignSelf: 'center',
  },
  info: {
    paddingTop: Spacing.xs,
  },
  name: {
    fontWeight: '600',
    marginVertical: moderateScale(2),
  },
  types: {
    flexDirection: 'row',
    gap: moderateScale(4),
    marginTop: moderateScale(4),
  },
});

export default React.memo(PokemonCard);
