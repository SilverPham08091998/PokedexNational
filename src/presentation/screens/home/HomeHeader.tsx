// Home — Header Section (Title + Filter Bar + Search)
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { AppInput, AppText } from '@presentation/components';
import en from '@locales/en.json';

interface HomeHeaderProps {
  loadedCount: number;
  query: string;
  onQueryChange: (text: string) => void;
  typeFilter: string | null;
  onFilterPress: () => void;
  onSortPress: () => void;
}

const HomeHeader: React.FC<HomeHeaderProps> = ({
  loadedCount,
  query,
  onQueryChange,
  typeFilter,
  onFilterPress,
  onSortPress,
}) => (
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
          onPress={onFilterPress}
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
          onPress={onSortPress}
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
        onChangeText={onQueryChange}
        leftIcon="search-outline"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
      />
    </View>
  </View>
);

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
});

export default React.memo(HomeHeader);
