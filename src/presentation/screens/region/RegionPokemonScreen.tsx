// Presentation - Region Pokémon Screen (Grid list with type filter + sort)
import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '@commons';
import { moderateScale, wp } from '@utils/responsive';
import { REGIONS } from '@domain/entities/Region';
import { PokemonListItem } from '@domain/entities/Pokemon';
import { useAppDispatch, useAppSelector } from '@lib/hooks';
import {
  fetchPokemonRequest,
  toggleFavorite,
  setTypeFilter,
  setSortOrder,
  clearFilters,
} from '@redux/pokemon';
import type { SortOrder } from '@redux/pokemon/types';
import {
  AppText,
  PokemonCard,
  ScreenContainer,
  TypeFilterOverlay,
  SortOverlay,
} from '@presentation/components';
import { RegionStackScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import en from '@locales/en.json';

type Props = RegionStackScreenProps<ScreenName.RegionPokemon>;

const RegionPokemonScreen: React.FC<Props> = ({ navigation, route }) => {
  const { regionId, regionName } = route.params;
  const dispatch = useAppDispatch();

  const { pokemonByRegion, favoriteIds, typeFilter, sortOrder, isLoadingList } = useAppSelector(
    (state) => state.pokemon,
  );

  const [showTypeFilter, setShowTypeFilter] = useState(false);
  const [showSortOverlay, setShowSortOverlay] = useState(false);

  // Find region data
  const region = useMemo(() => REGIONS.find((r) => r.id === regionId), [regionId]);

  // Fetch Pokémon on mount if not cached
  useEffect(() => {
    if (region && !pokemonByRegion[regionId]) {
      dispatch(fetchPokemonRequest(region.startId, region.endId));
    }
  }, [region, regionId, pokemonByRegion, dispatch]);

  // Clear filters when leaving
  useEffect(() => {
    return () => {
      dispatch(clearFilters());
    };
  }, [dispatch]);

  const regionPokemon = pokemonByRegion[regionId];

  // Apply filters + sort
  const filteredList = useMemo(() => {
    const raw = regionPokemon ?? [];
    let list = [...raw];

    // Type filter
    if (typeFilter) {
      list = list.filter((p) => p.types.some((t) => t.name === typeFilter));
    }

    // Sort
    switch (sortOrder) {
      case 'number_asc':
        list.sort((a, b) => a.id - b.id);
        break;
      case 'number_desc':
        list.sort((a, b) => b.id - a.id);
        break;
      case 'name_asc':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name_desc':
        list.sort((a, b) => b.name.localeCompare(a.name));
        break;
    }

    return list;
  }, [regionPokemon, typeFilter, sortOrder]);

  // Handlers
  const handlePokemonPress = useCallback(
    (id: number) => {
      navigation.navigate(ScreenName.RegionPokemonDetail, { pokemonId: id });
    },
    [navigation],
  );

  const handleToggleFavorite = useCallback(
    (id: number) => {
      dispatch(toggleFavorite(id));
    },
    [dispatch],
  );

  const handleTypeSelect = useCallback(
    (type: string | null) => {
      dispatch(setTypeFilter(type));
      setShowTypeFilter(false);
    },
    [dispatch],
  );

  const handleSortSelect = useCallback(
    (order: SortOrder) => {
      dispatch(setSortOrder(order));
      setShowSortOverlay(false);
    },
    [dispatch],
  );

  // Filter bar (header right)
  const headerRightContent = (
    <View style={styles.filterBar}>
      <TouchableOpacity
        onPress={() => setShowTypeFilter(true)}
        style={[styles.filterBtn, typeFilter ? styles.filterBtnActive : undefined]}
        hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
      >
        <Ionicons
          name="options-outline"
          size={moderateScale(18)}
          color={typeFilter ? Colors.white : Colors.textPrimary}
        />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => setShowSortOverlay(true)}
        style={styles.filterBtn}
        hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
      >
        <Ionicons
          name="swap-vertical-outline"
          size={moderateScale(18)}
          color={Colors.textPrimary}
        />
      </TouchableOpacity>
    </View>
  );

  const renderItem = useCallback(
    ({ item, index }: { item: PokemonListItem; index: number }) => (
      <PokemonCard
        pokemon={item}
        isFavorite={favoriteIds.includes(item.id)}
        onPress={handlePokemonPress}
        onToggleFavorite={handleToggleFavorite}
        index={index}
      />
    ),
    [favoriteIds, handlePokemonPress, handleToggleFavorite],
  );

  return (
    <ScreenContainer
      isHeader
      headerTitle={regionName}
      headerRight={headerRightContent}
      backgroundColor={Colors.background}
      statusBarStyle="dark-content"
    >
      {isLoadingList ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <AppText variant="body" color={Colors.textSecondary} style={styles.loadingText}>
            {en.loading_pokemon}
          </AppText>
        </View>
      ) : (
        <FlatList
          data={filteredList}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Ionicons name="search-outline" size={moderateScale(48)} color={Colors.lightGray} />
              <AppText variant="body" color={Colors.textSecondary} style={styles.emptyText}>
                {en.no_pokemon_found}
              </AppText>
            </View>
          }
        />
      )}

      {/* Overlays */}
      <TypeFilterOverlay
        visible={showTypeFilter}
        selectedType={typeFilter}
        onSelectType={handleTypeSelect}
        onClose={() => setShowTypeFilter(false)}
      />
      <SortOverlay
        visible={showSortOverlay}
        selectedOrder={sortOrder}
        onSelectOrder={handleSortSelect}
        onClose={() => setShowSortOverlay(false)}
      />
    </ScreenContainer>
  );
};

const CARD_WIDTH = (wp(375) - Spacing.lg * 2 - Spacing.sm) / 2;

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xxl,
  },
  row: {
    justifyContent: 'space-between',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: Spacing.md,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: Spacing.xxl * 2,
  },
  emptyText: {
    marginTop: Spacing.md,
  },
  filterBar: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  filterBtn: {
    padding: Spacing.xs,
    borderRadius: moderateScale(8),
    backgroundColor: Colors.inputBackground,
  },
  filterBtnActive: {
    backgroundColor: Colors.primary,
  },
});

// Suppress unused variable warning — CARD_WIDTH is used in PokemonCard
void CARD_WIDTH;

export default RegionPokemonScreen;
