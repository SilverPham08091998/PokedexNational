// Presentation - Pokémon Type Badge Component (Icon + Label)
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { TypeColors, TypeIcons, capitalizeType } from '@commons';
import { moderateScale } from '@utils/responsive';
import AppText from './AppText';

interface TypeBadgeProps {
  type: string;
  size?: 'sm' | 'md' | 'lg';
  /** Show only icon without text */
  iconOnly?: boolean;
}

const TypeBadge: React.FC<TypeBadgeProps> = ({ type, size = 'sm', iconOnly = false }) => {
  const bgColor = TypeColors[type] ?? '#AAA';
  const iconName = TypeIcons[type] ?? 'help-circle-outline';

  const sizeConfig = SIZE_MAP[size];

  if (iconOnly) {
    return (
      <View
        style={[
          styles.iconCircle,
          {
            backgroundColor: bgColor,
            width: sizeConfig.circleSize,
            height: sizeConfig.circleSize,
            borderRadius: sizeConfig.circleSize / 2,
          },
        ]}
      >
        <MaterialCommunityIcons name={iconName} size={sizeConfig.iconSize} color="#FFF" />
      </View>
    );
  }

  return (
    <View style={[styles.badge, { backgroundColor: bgColor }, sizeConfig.badgeStyle]}>
      <MaterialCommunityIcons name={iconName} size={sizeConfig.iconSize} color="#FFF" />
      <AppText variant="caption" color="#FFF" style={sizeConfig.textStyle}>
        {capitalizeType(type)}
      </AppText>
    </View>
  );
};

const SIZE_MAP = {
  sm: {
    iconSize: moderateScale(10),
    circleSize: moderateScale(22),
    badgeStyle: {
      paddingHorizontal: moderateScale(8),
      paddingVertical: moderateScale(3),
      gap: moderateScale(3),
    },
    textStyle: {
      fontSize: moderateScale(10),
      fontWeight: '600' as const,
    },
  },
  md: {
    iconSize: moderateScale(14),
    circleSize: moderateScale(30),
    badgeStyle: {
      paddingHorizontal: moderateScale(12),
      paddingVertical: moderateScale(5),
      gap: moderateScale(5),
    },
    textStyle: {
      fontSize: moderateScale(12),
      fontWeight: '600' as const,
    },
  },
  lg: {
    iconSize: moderateScale(18),
    circleSize: moderateScale(40),
    badgeStyle: {
      paddingHorizontal: moderateScale(16),
      paddingVertical: moderateScale(8),
      gap: moderateScale(6),
    },
    textStyle: {
      fontSize: moderateScale(14),
      fontWeight: '700' as const,
    },
  },
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: moderateScale(20),
    alignSelf: 'flex-start',
  },
  iconCircle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default React.memo(TypeBadge);
