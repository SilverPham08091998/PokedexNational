// Presentation - Region Pokémon Screen (Grid list with type filter + sort)
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Colors } from '@commons';
import { REGIONS } from '@domain/entities/Region';
import { useAppDispatch, useAppSelector } from '@lib/hooks';
import {
  clearFilters,
  fetchPokemonRequest,
  setSortOrder,
  setTypeFilter,
  toggleFavorite,
} from '@redux/pokemon';
import type { SortOrder } from '@redux/pokemon/types';
import { ScreenContainer, SortOverlay, TypeFilterOverlay } from '@presentation/components';
import { RegionStackScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import PokemonGridList from '../home/PokemonGridList';
import FilterBar from './FilterBar';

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
  }, [regionPokemon, typeFilter, sortOrder]);

  // Handlers
  const handlePokemonPress = useCallback(
    (id: number) =>
      navigation.navigate(ScreenName.RegionPokemonDetail, {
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

  return (
    <ScreenContainer
      isHeader
      headerTitle={regionName}
      headerRight={
        <FilterBar
          typeFilter={typeFilter}
          onFilterPress={() => setShowTypeFilter(true)}
          onSortPress={() => setShowSortOverlay(true)}
        />
      }
      backgroundColor={Colors.background}
      statusBarStyle="dark-content"
    >
      <PokemonGridList
        data={filteredList}
        favoriteIds={favoriteIds}
        onPokemonPress={handlePokemonPress}
        onToggleFavorite={handleToggleFavorite}
        isInitialLoading={isLoadingList}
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
    </ScreenContainer>
  );
};

export default RegionPokemonScreen;
