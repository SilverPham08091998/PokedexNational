// Presentation - Type Filter Overlay (uses BottomSheet)
import React from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Spacing, TypeColors, TypeIcons, ALL_TYPES, capitalizeType } from '@commons';
import { moderateScale } from '@utils/responsive';
import AppText from './AppText';
import BottomSheet from './BottomSheet';

interface TypeFilterOverlayProps {
  visible: boolean;
  selectedType: string | null;
  onSelectType: (type: string | null) => void;
  onClose: () => void;
}

const TypeFilterOverlay: React.FC<TypeFilterOverlayProps> = ({
  visible,
  selectedType,
  onSelectType,
  onClose,
}) => {
  const handleSelect = (type: string) => {
    onSelectType(selectedType === type ? null : type);
  };

  return (
    <BottomSheet visible={visible} onClose={onClose} snapPoints={['65%']}>
      {/* Header */}
      <View style={styles.header}>
        <AppText variant="h3">Types</AppText>
        <TouchableOpacity onPress={onClose} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Ionicons name="close" size={moderateScale(24)} color={Colors.textPrimary} />
        </TouchableOpacity>
      </View>

      {/* Type grid */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.grid}>
        {/* All (clear filter) */}
        <TouchableOpacity
          style={[
            styles.typeChip,
            { backgroundColor: Colors.inputBackground },
            !selectedType && styles.typeChipSelected,
          ]}
          onPress={() => onSelectType(null)}
        >
          <AppText
            variant="bodySmall"
            color={!selectedType ? Colors.white : Colors.textPrimary}
            style={styles.chipText}
          >
            All
          </AppText>
        </TouchableOpacity>

        {ALL_TYPES.map((type) => {
          const isSelected = selectedType === type;
          const bgColor = TypeColors[type] ?? Colors.gray;
          const iconName = TypeIcons[type] ?? 'help-circle-outline';

          return (
            <TouchableOpacity
              key={type}
              style={[
                styles.typeChip,
                { backgroundColor: isSelected ? bgColor : Colors.inputBackground },
                isSelected && styles.typeChipSelected,
              ]}
              onPress={() => handleSelect(type)}
            >
              <View
                style={[
                  styles.typeIconCircle,
                  { backgroundColor: isSelected ? 'rgba(255,255,255,0.3)' : bgColor },
                ]}
              >
                <MaterialCommunityIcons
                  name={iconName}
                  size={moderateScale(12)}
                  color={Colors.white}
                />
              </View>
              <AppText
                variant="bodySmall"
                color={isSelected ? Colors.white : Colors.textPrimary}
                style={styles.chipText}
              >
                {capitalizeType(type)}
              </AppText>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </BottomSheet>
  );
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
    gap: Spacing.sm,
  },
  typeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(8),
    borderRadius: moderateScale(20),
    gap: moderateScale(6),
  },
  typeChipSelected: {
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  typeIconCircle: {
    width: moderateScale(22),
    height: moderateScale(22),
    borderRadius: moderateScale(11),
    justifyContent: 'center',
    alignItems: 'center',
  },
  chipText: {
    fontWeight: '600',
  },
});

export default React.memo(TypeFilterOverlay);
