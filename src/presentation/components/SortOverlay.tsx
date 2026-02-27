// Presentation - Sort Order Content (used with BottomSheetManager)
import React, { useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import type { SortOrder } from '@redux/pokemon/types';
import AppText from './AppText';
import { BottomSheetManager } from './BottomSheetManager';

interface SortOption {
  value: SortOrder;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const SORT_OPTIONS: SortOption[] = [
  { value: 'number_asc', label: 'Number ↑ (Ascending)', icon: 'arrow-up' },
  { value: 'number_desc', label: 'Number ↓ (Descending)', icon: 'arrow-down' },
  { value: 'name_asc', label: 'Name A → Z', icon: 'text-outline' },
  { value: 'name_desc', label: 'Name Z → A', icon: 'text-outline' },
];

interface SortOverlayProps {
  visible: boolean;
  selectedOrder: SortOrder;
  onSelectOrder: (order: SortOrder) => void;
  onClose: () => void;
}

const SortContent: React.FC<Omit<SortOverlayProps, 'visible'>> = ({
  selectedOrder,
  onSelectOrder,
  onClose,
}) => (
  <View>
    {/* Header */}
    <View style={styles.header}>
      <AppText variant="h3">Sort by</AppText>
      <TouchableOpacity onPress={onClose} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
        <Ionicons name="close" size={moderateScale(24)} color={Colors.textPrimary} />
      </TouchableOpacity>
    </View>

    {/* Options */}
    {SORT_OPTIONS.map((option) => {
      const isSelected = selectedOrder === option.value;

      return (
        <TouchableOpacity
          key={option.value}
          style={[styles.option, isSelected && styles.optionSelected]}
          onPress={() => onSelectOrder(option.value)}
        >
          <View style={styles.optionLeft}>
            <Ionicons
              name={option.icon}
              size={moderateScale(20)}
              color={isSelected ? Colors.primary : Colors.textSecondary}
            />
            <AppText
              variant="body"
              color={isSelected ? Colors.primary : Colors.textPrimary}
              style={isSelected ? styles.optionTextSelected : undefined}
            >
              {option.label}
            </AppText>
          </View>
          {isSelected && (
            <Ionicons name="checkmark-circle" size={moderateScale(22)} color={Colors.primary} />
          )}
        </TouchableOpacity>
      );
    })}

    {/* Bottom spacing */}
    <View style={styles.bottomSpacer} />
  </View>
);

const SortOverlay: React.FC<SortOverlayProps> = ({
  visible,
  selectedOrder,
  onSelectOrder,
  onClose,
}) => {
  useEffect(() => {
    if (visible) {
      BottomSheetManager.show({
        key: 'sort-overlay',
        content: (
          <SortContent
            selectedOrder={selectedOrder}
            onSelectOrder={onSelectOrder}
            onClose={onClose}
          />
        ),
        maxHeightRatio: 0.45,
        onDismiss: onClose,
      });
    } else {
      if (BottomSheetManager.isActive('sort-overlay')) {
        BottomSheetManager.hide();
      }
    }
  }, [visible, selectedOrder, onSelectOrder, onClose]);

  return null;
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.md,
  },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  optionSelected: {
    backgroundColor: Colors.primary + '08',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  optionTextSelected: {
    fontWeight: '600',
  },
  bottomSpacer: {
    height: Spacing.xl,
  },
});

export default React.memo(SortOverlay);
