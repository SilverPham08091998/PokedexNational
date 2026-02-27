// Presentation - Home Screen (All Pokémon grid with search, type filter & sort)
import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { REGIONS } from '@domain/entities/Region';
import { PokemonListItem } from '@domain/entities/Pokemon';
import { useAppDispatch, useAppSelector } from '@lib/hooks';
import {
  fetchPokemonRequest,
  toggleFavorite,
  loadFavorites,
  setTypeFilter,
  setSortOrder,
  clearFilters,
} from '@redux/pokemon';
import { pokemonRepository } from '@di/container';
import type { SortOrder } from '@redux/pokemon/types';
import {
  AppInput,
  AppText,
  PokemonCard,
  ScreenContainer,
  TypeFilterOverlay,
  SortOverlay,
} from '@presentation/components';
import { HomeStackScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import en from '@locales/en.json';

type Props = HomeStackScreenProps<ScreenName.HomeMain>;

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();

  const { pokemonByRegion, favoriteIds, typeFilter, sortOrder, isLoadingList } = useAppSelector(
    (state) => state.pokemon,
  );

  const [query, setQuery] = useState('');
  const [showTypeFilter, setShowTypeFilter] = useState(false);
  const [showSortOverlay, setShowSortOverlay] = useState(false);

  // Load favorites on mount
  useEffect(() => {
    dispatch(loadFavorites());
  }, [dispatch]);

  // Progressively load all regions
  useEffect(() => {
    for (const region of REGIONS) {
      if (!pokemonByRegion[region.id]) {
        dispatch(fetchPokemonRequest(region.startId, region.endId));
        break; // Load one region at a time
      }
    }
  }, [pokemonByRegion, dispatch]);

  // Clear filters on unmount
  useEffect(() => {
    return () => {
      dispatch(clearFilters());
    };
  }, [dispatch]);

  // Aggregate all loaded Pokémon
  const allPokemon = useMemo(() => {
    const result: PokemonListItem[] = [];
    for (const list of Object.values(pokemonByRegion)) {
      result.push(...list);
    }
    return result.sort((a, b) => a.id - b.id);
  }, [pokemonByRegion]);

  // Apply search → type filter → sort
  const filteredList = useMemo(() => {
    // 1. Search filter
    let list = query.trim() ? pokemonRepository.searchPokemon(query, allPokemon) : [...allPokemon];

    // 2. Type filter
    if (typeFilter) {
      list = list.filter((p) => p.types.some((t) => t.name === typeFilter));
    }

    // 3. Sort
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
  }, [allPokemon, query, typeFilter, sortOrder]);

  // Handlers
  const handlePokemonPress = useCallback(
    (id: number) => {
      navigation.navigate(ScreenName.HomePokemonDetail, { pokemonId: id });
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

  const loadedCount = allPokemon.length;
  const isInitialLoading = isLoadingList && loadedCount === 0;

  return (
    <ScreenContainer backgroundColor={Colors.background} statusBarStyle="dark-content">
      {/* Header + Search + Filter bar */}
      <View style={styles.headerSection}>
        <View style={styles.titleRow}>
          <View style={styles.titleCol}>
            <AppText variant="h1" color={Colors.textPrimary}>
              {en.home_title}
            </AppText>
            <AppText variant="bodySmall" color={Colors.textSecondary}>
              {en.home_pokemon_loaded.replace('{count}', loadedCount.toString())}
            </AppText>
          </View>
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
        </View>
        <View style={styles.searchBar}>
          <AppInput
            placeholder={en.search_placeholder}
            value={query}
            onChangeText={setQuery}
            leftIcon="search-outline"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
          />
        </View>
      </View>

      {/* Content */}
      {isInitialLoading ? (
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
          columnWrapperStyle={filteredList.length > 0 ? styles.row : undefined}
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
          ListFooterComponent={
            isLoadingList && loadedCount > 0 ? (
              <View style={styles.footerLoading}>
                <ActivityIndicator size="small" color={Colors.primary} />
                <AppText variant="caption" color={Colors.textSecondary} style={styles.footerText}>
                  {en.loading_more_pokemon}
                </AppText>
              </View>
            ) : null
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

const styles = StyleSheet.create({
  headerSection: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  titleCol: {
    flex: 1,
  },
  filterBar: {
    flexDirection: 'row',
    gap: Spacing.xs,
    marginLeft: Spacing.md,
  },
  filterBtn: {
    padding: Spacing.xs,
    borderRadius: moderateScale(8),
    backgroundColor: Colors.inputBackground,
  },
  filterBtnActive: {
    backgroundColor: Colors.primary,
  },
  searchBar: {
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  list: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xxl,
    flexGrow: 1,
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
  footerLoading: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    gap: Spacing.sm,
  },
  footerText: {
    marginLeft: Spacing.xs,
  },
});

export default HomeScreen;
