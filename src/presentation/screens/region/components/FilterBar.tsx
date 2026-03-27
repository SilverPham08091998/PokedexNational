// Region — Filter Bar (Type + Sort buttons for header right)
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';

interface FilterBarProps {
  typeFilter: string | null;
  onFilterPress: () => void;
  onSortPress: () => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ typeFilter, onFilterPress, onSortPress }) => (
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
      <Ionicons name="swap-vertical-outline" size={moderateScale(18)} color={Colors.textPrimary} />
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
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

export default React.memo(FilterBar);
