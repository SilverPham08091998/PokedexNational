// Presentation - Pokémon Detail Screen
// Independent screen used by PokemonDetailNavigator.
// Sub-components live in shared/pokemonDetail/ for reuse.
import React, { useCallback, useEffect, useMemo } from 'react';
import { ActivityIndicator, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Colors,
  formatPokemonId,
  formatPokemonName,
  Spacing,
  TypeColors,
  TypeColorsLight,
  TypeImages,
} from '@commons';
import { moderateScale, wp } from '@utils/responsive';
import { useAppDispatch, useAppSelector } from '@lib/hooks';
import { fetchPokemonDetailRequest, toggleFavorite } from '@redux/pokemon';
import { AppText, ScreenContainer, TypeBadge } from '@presentation/components';
import {
  AboutSection,
  EvolutionSection,
  GenderSection,
  MovesSection,
  TYPE_WEAKNESSES,
  WeaknessesSection,
} from '@presentation/screens/pokemon-detail/components';
import { PokemonDetailScreenProps, ScreenName } from '@presentation/navigation';
import en from '@locales/en.json';

type Props = PokemonDetailScreenProps<ScreenName.PokemonDetailMain>;

const PokemonDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { pokemonId } = route.params;
  const dispatch = useAppDispatch();

  const detail = useAppSelector((state) => state.pokemon.pokemonDetails[pokemonId]);
  const isLoading = useAppSelector((state) => state.pokemon.isLoadingDetail);
  const favoriteIds = useAppSelector((state) => state.pokemon.favoriteIds);
  const isFavorite = favoriteIds.includes(pokemonId);
  const machines = useAppSelector((state) => state.gameData.machines);
  const versionGroups = useAppSelector((state) => state.gameData.versionGroups);

  useEffect(() => {
    if (!detail) {
      dispatch(fetchPokemonDetailRequest(pokemonId));
    }
  }, [pokemonId, detail, dispatch]);

  const handleToggleFavorite = useCallback(() => {
    dispatch(toggleFavorite(pokemonId));
  }, [dispatch, pokemonId]);

  const handleEvolutionPress = useCallback(
    (id: number) => {
      if (id !== pokemonId) {
        navigation.push(ScreenName.PokemonDetailMain, { pokemonId: id });
      }
    },
    [navigation, pokemonId],
  );

  // Compute weaknesses from types
  const weaknesses = useMemo(() => {
    if (!detail) return [];
    const weakSet = new Set<string>();
    for (const t of detail.types) {
      const ws = TYPE_WEAKNESSES[t.name];
      if (ws) ws.forEach((w) => weakSet.add(w));
    }
    return Array.from(weakSet);
  }, [detail]);

  // Get latest version group for move filtering
  const latestVersionGroup = useMemo(() => {
    if (versionGroups.length === 0) return undefined;
    // Sort by id descending, pick the last one
    const sorted = [...versionGroups].sort((a, b) => b.id - a.id);
    return sorted[0]?.name;
  }, [versionGroups]);

  if (isLoading || !detail) {
    return (
      <ScreenContainer isHeader headerTitle="" backgroundColor={Colors.white}>
        <View style={styles.loading}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      </ScreenContainer>
    );
  }

  const primaryType = detail.types[0]?.name ?? 'normal';
  const accentColor = TypeColors[primaryType] ?? Colors.primary;
  const accentLight = TypeColorsLight[primaryType] ?? Colors.inputBackground;
  const description = detail.description || en.pokemon_description_unavailable;
  const typeImage = TypeImages[primaryType];

  return (
    <ScreenContainer
      backgroundColor={Colors.white}
      statusBarStyle="dark-content"
      scrollable
      contentStyle={styles.scrollContent}
      renderHeader={(topInset) => (
        <LinearGradient
          colors={[accentLight, accentColor]}
          start={{ x: 0.3, y: 0 }}
          end={{ x: 0.7, y: 1 }}
          style={[styles.heroGradient, { paddingTop: topInset }]}
        >
          {/* Type image watermark */}
          {typeImage && (
            <Image source={typeImage} style={styles.typeWatermark} resizeMode="contain" />
          )}

          {/* Header bar */}
          <View style={styles.headerBar}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.headerButton}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons name="chevron-back" size={moderateScale(24)} color={Colors.white} />
            </TouchableOpacity>
            <AppText variant="h3" color={Colors.white} style={styles.headerTitle}>
              {formatPokemonName(detail.name)}
            </AppText>
            <TouchableOpacity
              onPress={handleToggleFavorite}
              style={styles.headerButton}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons
                name={isFavorite ? 'heart' : 'heart-outline'}
                size={moderateScale(24)}
                color={Colors.white}
              />
            </TouchableOpacity>
          </View>

          {/* Pokemon image */}
          <Animated.View
            entering={FadeInUp.delay(150).duration(500).springify().damping(12)}
            style={styles.heroImageWrap}
          >
            <Image
              source={{ uri: detail.imageUrl }}
              style={styles.heroImage}
              resizeMode="contain"
            />
          </Animated.View>
        </LinearGradient>
      )}
    >
      {/* Name + ID */}
      <Animated.View entering={FadeInUp.delay(200).duration(400)} style={styles.nameBlock}>
        <AppText variant="h1" style={styles.pokemonName}>
          {formatPokemonName(detail.name)}
        </AppText>
        <AppText variant="caption" color={Colors.textSecondary}>
          {formatPokemonId(detail.id)}
        </AppText>
      </Animated.View>

      {/* Type badges */}
      <Animated.View entering={FadeInUp.delay(250).duration(400)} style={styles.typesRow}>
        {detail.types.map((t) => (
          <TypeBadge key={t.name} type={t.name} size="md" />
        ))}
      </Animated.View>

      {/* Description */}
      <Animated.View entering={FadeInUp.delay(300).duration(400)}>
        <AppText variant="bodySmall" color={Colors.textSecondary} style={styles.description}>
          {description}
        </AppText>
      </Animated.View>

      {/* Weight / Height / Category / Ability */}
      <AboutSection
        height={detail.height}
        weight={detail.weight}
        category={detail.category}
        ability={detail.abilities[0] ?? ''}
        accentColor={accentColor}
      />

      {/* Gender */}
      <GenderSection genderRate={detail.genderRate} accentColor={accentColor} />

      {/* Weaknesses */}
      <WeaknessesSection weaknesses={weaknesses} accentColor={accentColor} />

      {/* Evolutions */}
      <EvolutionSection
        evolutions={detail.evolutionChain}
        accentColor={accentColor}
        accentLight={accentLight}
        onPokemonPress={handleEvolutionPress}
      />

      {/* TM/HM & Moves */}
      <MovesSection
        moves={detail.moves}
        machines={machines}
        accentColor={accentColor}
        latestVersionGroup={latestVersionGroup}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroGradient: {
    alignItems: 'center',
    borderBottomLeftRadius: moderateScale(32),
    borderBottomRightRadius: moderateScale(32),
    overflow: 'hidden',
  },
  typeWatermark: {
    position: 'absolute',
    width: wp(180),
    height: wp(180),
    opacity: 0.4,
    right: wp(10),
    top: wp(10),
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    width: '100%',
  },
  headerButton: {
    padding: Spacing.xs,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
  },
  heroImageWrap: {
    paddingBottom: Spacing.md,
  },
  heroImage: {
    width: wp(180),
    height: wp(180),
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxl * 2,
  },
  nameBlock: {
    alignItems: 'flex-start',
    marginBottom: Spacing.xs,
  },
  pokemonName: {
    fontSize: moderateScale(28),
    fontWeight: '800',
  },
  typesRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  description: {
    lineHeight: moderateScale(20),
    textAlign: 'left',
  },
});

export default PokemonDetailScreen;
