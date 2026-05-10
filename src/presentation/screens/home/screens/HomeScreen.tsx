// Presentation - Home Screen (All Pokémon grid with search, type filter & sort)
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Colors } from '@commons';
import { REGIONS } from '@domain/entities/Region';
import { PokemonListItem } from '@domain/entities/Pokemon';
import { useAppDispatch, useAppSelector } from '@lib/hooks';
import {
  clearFilters,
  fetchPokemonRequest,
  loadFavorites,
  loadTeam,
  setSortOrder,
  setTypeFilter,
  toggleFavorite,
} from '@redux/pokemon';
import { searchPokemonUseCase } from '@di/container';
import type { SortOrder } from '@redux/pokemon/types';
import {
  PokemonGridList,
  PokemonQuickSheet,
  ScreenContainer,
  SortOverlay,
  TypeFilterOverlay,
} from '@presentation/components';
import { HomeStackScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import HomeHeader from '../components/HomeHeader';

type Props = HomeStackScreenProps<ScreenName.HomeMain>;

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();

  const { pokemonByRegion, favoriteIds, typeFilter, sortOrder, isLoadingList } = useAppSelector(
    (state) => state.pokemon,
  );

  const [query, setQuery] = useState('');
  const [showTypeFilter, setShowTypeFilter] = useState(false);
  const [showSortOverlay, setShowSortOverlay] = useState(false);
  const [quickSheetPokemon, setQuickSheetPokemon] = useState<PokemonListItem | null>(null);

  // Load favorites and team on mount
  useEffect(() => {
    dispatch(loadFavorites());
    dispatch(loadTeam());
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
    let list = query.trim() ? searchPokemonUseCase.execute(query, allPokemon) : [...allPokemon];

    if (typeFilter) {
      list = list.filter((p) => p.types.some((t) => t.name === typeFilter));
    }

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
    (id: number) =>
      navigation.navigate(ScreenName.HomePokemonDetail, {
        screen: ScreenName.PokemonDetailMain,
        params: { pokemonId: id },
      }),
    [navigation],
  );

  const handleToggleFavorite = useCallback(
    (id: number) => dispatch(toggleFavorite(id)),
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

  const handleLongPress = useCallback((pokemon: PokemonListItem) => {
    setQuickSheetPokemon(pokemon);
  }, []);

  const handleCloseQuickSheet = useCallback(() => {
    setQuickSheetPokemon(null);
  }, []);

  const loadedCount = allPokemon.length;

  return (
    <ScreenContainer backgroundColor={Colors.background} statusBarStyle="dark-content">
      <HomeHeader
        loadedCount={loadedCount}
        query={query}
        onQueryChange={setQuery}
        typeFilter={typeFilter}
        onFilterPress={() => setShowTypeFilter(true)}
        onSortPress={() => setShowSortOverlay(true)}
      />

      <PokemonGridList
        data={filteredList}
        favoriteIds={favoriteIds}
        onPokemonPress={handlePokemonPress}
        onToggleFavorite={handleToggleFavorite}
        onLongPress={handleLongPress}
        isInitialLoading={isLoadingList && loadedCount === 0}
        isLoadingMore={isLoadingList && loadedCount > 0}
      />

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

      <PokemonQuickSheet
        pokemon={quickSheetPokemon}
        visible={quickSheetPokemon !== null}
        onClose={handleCloseQuickSheet}
      />
    </ScreenContainer>
  );
};

export default HomeScreen;
