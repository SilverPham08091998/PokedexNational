// Favorites — Swipeable Pokémon Row Item
// Horizontal card: info left, image right. Swipe left reveals delete action.
import React, { useCallback } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  FadeInDown,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import { Colors, formatPokemonName, Spacing, TypeColorsLight } from '@commons';
import { moderateScale } from '@utils/responsive';
import { PokemonListItem } from '@domain/entities/Pokemon';
import { AppText, PokemonImageArea, TypeBadge } from '@presentation/components';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface FavoritePokemonItemProps {
  pokemon: PokemonListItem;
  onPress: (id: number) => void;
  onRemove: (id: number) => void;
  index?: number;
}

const CARD_HEIGHT = moderateScale(148);
const IMAGE_AREA_WIDTH = moderateScale(145);
const IMAGE_SIZE = moderateScale(90);
const DELETE_WIDTH = moderateScale(80);
const SWIPE_THRESHOLD = -DELETE_WIDTH * 0.4;
const CARD_RADIUS = moderateScale(20);
const TYPE_ICON_SIZE = moderateScale(100);

/** Format Pokémon ID as "Nº006" */
const formatPokemonNumber = (id: number): string => `Nº${id.toString().padStart(3, '0')}`;

const FavoritePokemonItem: React.FC<FavoritePokemonItemProps> = ({
  pokemon,
  onPress,
  onRemove,
  index = 0,
}) => {
  const primaryType = pokemon.types[0]?.name ?? 'normal';
  const bgColor = TypeColorsLight[primaryType] ?? Colors.inputBackground;

  // ─── Swipe animation ────────────────────────────────────
  const translateX = useSharedValue(0);
  const contextX = useSharedValue(0);
  const isOpen = useSharedValue(false);

  // ─── Card press animation ──────────────────────────────
  const cardScale = useSharedValue(1);

  const handlePressIn = useCallback(() => {
    cardScale.value = withSpring(0.97, { damping: 15, stiffness: 400 });
  }, [cardScale]);

  const handlePressOut = useCallback(() => {
    cardScale.value = withSpring(1, { damping: 12, stiffness: 300 });
  }, [cardScale]);

  const handlePress = useCallback(() => {
    if (isOpen.value) {
      translateX.value = withSpring(0, { damping: 20, stiffness: 200 });
      isOpen.value = false;
    } else {
      onPress(pokemon.id);
    }
  }, [onPress, pokemon.id, translateX, isOpen]);

  const handleRemove = useCallback(() => {
    onRemove(pokemon.id);
  }, [onRemove, pokemon.id]);

  // ─── Pan gesture ────────────────────────────────────────
  const panGesture = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .failOffsetY([-5, 5])
    .onStart(() => {
      contextX.value = translateX.value;
    })
    .onUpdate((event) => {
      const newX = contextX.value + event.translationX;
      translateX.value = Math.max(-DELETE_WIDTH, Math.min(0, newX));
    })
    .onEnd((event) => {
      const shouldOpen = translateX.value < SWIPE_THRESHOLD || event.velocityX < -500;
      if (shouldOpen) {
        translateX.value = withSpring(-DELETE_WIDTH, { damping: 20, stiffness: 200 });
        isOpen.value = true;
      } else {
        translateX.value = withSpring(0, { damping: 20, stiffness: 200 });
        isOpen.value = false;
      }
    });

  // ─── Animated styles ────────────────────────────────────
  const cardAnimStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }, { scale: cardScale.value }],
  }));

  const deleteAnimStyle = useAnimatedStyle(() => {
    const opacity = interpolate(translateX.value, [0, -DELETE_WIDTH], [0, 1]);
    const scale = interpolate(translateX.value, [0, -DELETE_WIDTH], [0.5, 1]);
    return {
      opacity,
      transform: [{ scale }],
    };
  });

  const delay = Math.min(index, 10) * 60;

  return (
    <Animated.View
      entering={FadeInDown.delay(delay).duration(400).springify().damping(14)}
      style={styles.wrapper}
    >
      {/* Delete action (behind card) */}
      <Animated.View style={[styles.deleteContainer, deleteAnimStyle]}>
        <Pressable
          style={styles.deleteButton}
          onPress={handleRemove}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name="trash-outline" size={moderateScale(28)} color={Colors.white} />
        </Pressable>
      </Animated.View>

      {/* Card (swipeable) */}
      <GestureDetector gesture={panGesture}>
        <AnimatedPressable
          style={[styles.card, { backgroundColor: bgColor }, cardAnimStyle]}
          onPress={handlePress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
        >
          {/* Left: Info */}
          <View style={styles.info}>
            <AppText variant="caption" color={Colors.textSecondary} style={styles.pokemonId}>
              {formatPokemonNumber(pokemon.id)}
            </AppText>
            <AppText variant="h2" style={styles.name} numberOfLines={1}>
              {formatPokemonName(pokemon.name)}
            </AppText>
            <View style={styles.types}>
              {pokemon.types.map((t) => (
                <TypeBadge key={t.name} type={t.name} size="sm" />
              ))}
            </View>
          </View>

          {/* Right: Image area with gradient background */}
          <PokemonImageArea
            primaryType={primaryType}
            imageUrl={pokemon.imageUrl}
            width={IMAGE_AREA_WIDTH}
            imageSize={IMAGE_SIZE}
            typeIconSize={TYPE_ICON_SIZE}
            borderRadius={CARD_RADIUS}
          />
        </AnimatedPressable>
      </GestureDetector>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: Spacing.md,
    position: 'relative',
  },
  // ─── Delete action ──────────────────────────────────
  deleteContainer: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: DELETE_WIDTH,
    borderRadius: CARD_RADIUS,
    backgroundColor: Colors.error,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButton: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  // ─── Card ───────────────────────────────────────────
  card: {
    flexDirection: 'row',
    alignItems: 'stretch',
    borderRadius: CARD_RADIUS,
    height: CARD_HEIGHT,
    overflow: 'hidden',
  },
  // ─── Info (left side) ──────────────────────────────
  info: {
    flex: 1,
    justifyContent: 'center',
    paddingLeft: Spacing.lg,
    paddingRight: Spacing.sm,
    paddingVertical: Spacing.md,
  },
  pokemonId: {
    fontStyle: 'italic',
    fontSize: moderateScale(13),
  },
  name: {
    fontWeight: '800',
    marginTop: moderateScale(2),
    marginBottom: moderateScale(8),
  },
  types: {
    flexDirection: 'row',
    gap: moderateScale(6),
  },
});

export default React.memo(FavoritePokemonItem);
