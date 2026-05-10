// Home — Pokémon Grid List (shared between Home + Region)
import React from 'react';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { PokemonListItem } from '@domain/entities/Pokemon';
import { AppText, PokemonCard } from '@presentation/components/index';
import en from '@locales/en.json';

interface PokemonGridListProps {
  data: PokemonListItem[];
  favoriteIds: number[];
  onPokemonPress: (id: number) => void;
  onToggleFavorite: (id: number) => void;
  onLongPress?: (pokemon: PokemonListItem) => void;
  isInitialLoading?: boolean;
  isLoadingMore?: boolean;
  ListHeaderComponent?: React.ReactElement;
}

const PokemonGridList: React.FC<PokemonGridListProps> = ({
  data,
  favoriteIds,
  onPokemonPress,
  onToggleFavorite,
  onLongPress,
  isInitialLoading = false,
  isLoadingMore = false,
  ListHeaderComponent,
}) => {
  const renderItem = React.useCallback(
    ({ item, index }: { item: PokemonListItem; index: number }) => (
      <PokemonCard
        pokemon={item}
        isFavorite={favoriteIds.includes(item.id)}
        onPress={onPokemonPress}
        onToggleFavorite={onToggleFavorite}
        onLongPress={onLongPress}
        index={index}
      />
    ),
    [favoriteIds, onPokemonPress, onToggleFavorite, onLongPress],
  );

  if (isInitialLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <AppText variant="body" color={Colors.textSecondary} style={styles.loadingText}>
          {en.loading_pokemon}
        </AppText>
      </View>
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderItem}
      numColumns={2}
      columnWrapperStyle={data.length > 0 ? styles.row : undefined}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={ListHeaderComponent}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Ionicons name="search-outline" size={moderateScale(48)} color={Colors.lightGray} />
          <AppText variant="body" color={Colors.textSecondary} style={styles.emptyText}>
            {en.no_pokemon_found}
          </AppText>
        </View>
      }
      ListFooterComponent={
        isLoadingMore ? (
          <View style={styles.footerLoading}>
            <ActivityIndicator size="small" color={Colors.primary} />
            <AppText variant="caption" color={Colors.textSecondary} style={styles.footerText}>
              {en.loading_more_pokemon}
            </AppText>
          </View>
        ) : null
      }
    />
  );
};

const styles = StyleSheet.create({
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

export default React.memo(PokemonGridList);
