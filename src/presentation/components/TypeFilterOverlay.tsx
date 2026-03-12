// Presentation - Type Filter Content (used with BottomSheetManager)
import React, { useEffect } from 'react';
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ALL_TYPES, capitalizeType, Colors, Spacing, TypeColors, TypeImages } from '@commons';
import { moderateScale } from '@utils/responsive';
import AppText from './AppText';
import { BottomSheetManager } from './BottomSheetManager';

interface TypeFilterOverlayProps {
  visible: boolean;
  selectedType: string | null;
  onSelectType: (type: string | null) => void;
  onClose: () => void;
}

const TypeFilterContent: React.FC<Omit<TypeFilterOverlayProps, 'visible'>> = ({
  selectedType,
  onSelectType,
  onClose,
}) => {
  const handleSelect = (type: string) => {
    onSelectType(selectedType === type ? null : type);
  };

  return (
    <View style={styles.root}>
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
          const imageSource = TypeImages[type];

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
                {imageSource && (
                  <Image
                    source={imageSource}
                    style={{ width: moderateScale(12), height: moderateScale(12) }}
                    resizeMode="contain"
                  />
                )}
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
    </View>
  );
};

const TypeFilterOverlay: React.FC<TypeFilterOverlayProps> = ({
  visible,
  selectedType,
  onSelectType,
  onClose,
}) => {
  useEffect(() => {
    if (visible) {
      BottomSheetManager.show({
        key: 'type-filter',
        content: (
          <TypeFilterContent
            selectedType={selectedType}
            onSelectType={onSelectType}
            onClose={onClose}
          />
        ),
        maxHeightRatio: 0.65,
        onDismiss: onClose,
      });
    } else {
      if (BottomSheetManager.isActive('type-filter')) {
        BottomSheetManager.hide();
      }
    }
  }, [visible, selectedType, onSelectType, onClose]);

  return null;
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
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
