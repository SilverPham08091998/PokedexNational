// Presentation - Favorites Screen (Grid of favorited Pokémon)
import React, { useEffect, useMemo, useCallback } from 'react';
import { View, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { PokemonListItem } from '@domain/entities/Pokemon';
import { REGIONS } from '@domain/entities/Region';
import { useAppDispatch, useAppSelector } from '@lib/hooks';
import { fetchPokemonRequest, toggleFavorite, loadFavorites } from '@redux/pokemon';
import { AppText, PokemonCard, ScreenContainer } from '@presentation/components';
import { FavoritesStackScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import en from '@locales/en.json';

type Props = FavoritesStackScreenProps<ScreenName.FavoritesMain>;

const FavoritesScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { pokemonByRegion, favoriteIds, isLoadingList } = useAppSelector((state) => state.pokemon);

  // Load favorites on mount
  useEffect(() => {
    dispatch(loadFavorites());
  }, [dispatch]);

  // Ensure all regions are fetched so we can resolve favorite Pokémon info
  useEffect(() => {
    for (const region of REGIONS) {
      if (!pokemonByRegion[region.id]) {
        dispatch(fetchPokemonRequest(region.startId, region.endId));
      }
    }
  }, [pokemonByRegion, dispatch]);

  // Collect favorite Pokémon from all regions
  const favoritePokemon: PokemonListItem[] = useMemo(() => {
    if (favoriteIds.length === 0) return [];

    const allPokemon: PokemonListItem[] = [];
    for (const list of Object.values(pokemonByRegion)) {
      allPokemon.push(...list);
    }

    return allPokemon.filter((p) => favoriteIds.includes(p.id)).sort((a, b) => a.id - b.id);
  }, [favoriteIds, pokemonByRegion]);

  const handlePokemonPress = useCallback(
    (id: number) => {
      navigation.navigate(ScreenName.FavoritesPokemonDetail, { pokemonId: id });
    },
    [navigation],
  );

  const handleToggleFavorite = useCallback(
    (id: number) => {
      dispatch(toggleFavorite(id));
    },
    [dispatch],
  );

  const renderItem = useCallback(
    ({ item, index }: { item: PokemonListItem; index: number }) => (
      <PokemonCard
        pokemon={item}
        isFavorite={true}
        onPress={handlePokemonPress}
        onToggleFavorite={handleToggleFavorite}
        index={index}
      />
    ),
    [handlePokemonPress, handleToggleFavorite],
  );

  const isStillLoading = isLoadingList && favoritePokemon.length === 0 && favoriteIds.length > 0;

  return (
    <ScreenContainer backgroundColor={Colors.background} statusBarStyle="dark-content">
      {isStillLoading ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      ) : (
        <FlatList
          data={favoritePokemon}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          numColumns={2}
          columnWrapperStyle={favoritePokemon.length > 0 ? styles.row : undefined}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.header}>
              <AppText variant="h1" color={Colors.textPrimary}>
                {en.favorites_title}
              </AppText>
              {favoritePokemon.length > 0 && (
                <AppText variant="body" color={Colors.textSecondary} style={styles.headerCount}>
                  {en.favorites_count.replace('{count}', favoritePokemon.length.toString())}
                </AppText>
              )}
            </View>
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Ionicons name="heart-outline" size={moderateScale(64)} color={Colors.lightGray} />
              <AppText variant="h3" color={Colors.textSecondary} style={styles.emptyTitle}>
                {en.favorites_empty_title}
              </AppText>
              <AppText
                variant="body"
                color={Colors.textSecondary}
                align="center"
                style={styles.emptyDesc}
              >
                {en.favorites_empty_desc}
              </AppText>
            </View>
          }
        />
      )}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl,
    flexGrow: 1,
  },
  row: {
    justifyContent: 'space-between',
  },
  header: {
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  headerCount: {
    marginTop: Spacing.xs,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xxl,
  },
  emptyTitle: {
    marginTop: Spacing.md,
  },
  emptyDesc: {
    marginTop: Spacing.sm,
  },
});

export default FavoritesScreen;
