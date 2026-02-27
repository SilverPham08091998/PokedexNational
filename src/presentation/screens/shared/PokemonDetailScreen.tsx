// Presentation - Pokémon Detail Screen
import React, { useEffect, useCallback, useMemo } from 'react';
import { View, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, TypeColors, TypeColorsLight, formatPokemonName } from '@commons';
import { moderateScale } from '@utils/responsive';
import { useAppDispatch, useAppSelector } from '@lib/hooks';
import { fetchPokemonDetailRequest, toggleFavorite } from '@redux/pokemon';
import { AppText, TypeBadge, ScreenContainer } from '@presentation/components';
import {
  HeroSection,
  AboutSection,
  AbilitiesSection,
  StatsSection,
  WeaknessesSection,
  TYPE_WEAKNESSES,
} from './pokemonDetail';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

// Accept any stack that passes { pokemonId: number } as params
type Props = NativeStackScreenProps<Record<string, { pokemonId: number }>, string>;

const PokemonDetailScreen: React.FC<Props> = ({ route }) => {
  const { pokemonId } = route.params;
  const dispatch = useAppDispatch();

  const detail = useAppSelector((state) => state.pokemon.pokemonDetails[pokemonId]);
  const isLoading = useAppSelector((state) => state.pokemon.isLoadingDetail);
  const favoriteIds = useAppSelector((state) => state.pokemon.favoriteIds);
  const isFavorite = favoriteIds.includes(pokemonId);

  useEffect(() => {
    if (!detail) {
      dispatch(fetchPokemonDetailRequest(pokemonId));
    }
  }, [pokemonId, detail, dispatch]);

  const handleToggleFavorite = useCallback(() => {
    dispatch(toggleFavorite(pokemonId));
  }, [dispatch, pokemonId]);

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

  // Total base stats
  const totalStats = useMemo(() => {
    if (!detail) return 0;
    return detail.stats.reduce((sum, s) => sum + s.value, 0);
  }, [detail]);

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

  return (
    <ScreenContainer
      isHeader
      headerTitle={formatPokemonName(detail.name)}
      headerRight={
        <TouchableOpacity
          onPress={handleToggleFavorite}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={moderateScale(24)}
            color={isFavorite ? Colors.error : Colors.textPrimary}
          />
        </TouchableOpacity>
      }
      backgroundColor={Colors.white}
      statusBarStyle="dark-content"
      scrollable
    >
      {/* ─── Hero Section ─────────────────────────────── */}
      <HeroSection detail={detail} accentColor={accentColor} />

      {/* ─── Info Section ─────────────────────────────── */}
      <View style={styles.infoSection}>
        {/* Name + Types */}
        <Animated.View entering={FadeInUp.delay(250).duration(400)}>
          <AppText variant="h1" style={styles.pokemonName}>
            {formatPokemonName(detail.name)}
          </AppText>
          <View style={styles.typesRow}>
            {detail.types.map((t) => (
              <TypeBadge key={t.name} type={t.name} size="md" />
            ))}
          </View>
        </Animated.View>

        <AboutSection
          height={detail.height}
          weight={detail.weight}
          totalStats={totalStats}
          accentColor={accentColor}
        />

        <AbilitiesSection
          abilities={detail.abilities}
          accentColor={accentColor}
          accentLight={accentLight}
        />

        <StatsSection stats={detail.stats} totalStats={totalStats} accentColor={accentColor} />

        <WeaknessesSection weaknesses={weaknesses} accentColor={accentColor} />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoSection: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxl * 2,
  },
  pokemonName: {
    fontSize: moderateScale(28),
    fontWeight: '700',
  },
  typesRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
});

export default PokemonDetailScreen;
