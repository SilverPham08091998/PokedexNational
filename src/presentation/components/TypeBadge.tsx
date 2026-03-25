// Presentation - Pokémon Type Badge Component (Image + Label)
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { capitalizeType, TypeColors, TypeImages } from '@commons';
import { moderateScale } from '@utils/responsive';
import AppText from './AppText';

interface TypeBadgeProps {
  type: string;
  size?: 'sm' | 'md' | 'lg' | 'wide';
  /** Show only icon without text */
  iconOnly?: boolean;
}

const TypeBadge: React.FC<TypeBadgeProps> = ({ type, size = 'sm', iconOnly = false }) => {
  const bgColor = TypeColors[type] ?? '#AAA';
  const imageSource = TypeImages[type];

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
        {imageSource && (
          <Image
            source={imageSource}
            style={{ width: sizeConfig.iconSize, height: sizeConfig.iconSize }}
            resizeMode="contain"
          />
        )}
      </View>
    );
  }

  return (
    <View style={[styles.badge, { backgroundColor: bgColor }, sizeConfig.badgeStyle]}>
      {/* White circle with type image */}
      <View
        style={[
          styles.imageCircle,
          {
            width: sizeConfig.imageCircleSize,
            height: sizeConfig.imageCircleSize,
            borderRadius: sizeConfig.imageCircleSize / 2,
          },
        ]}
      >
        {imageSource && (
          <Image
            source={imageSource}
            style={{ width: sizeConfig.imageInCircle, height: sizeConfig.imageInCircle }}
            resizeMode="contain"
          />
        )}
      </View>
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
    imageCircleSize: moderateScale(20),
    imageInCircle: moderateScale(12),
    badgeStyle: {
      alignSelf: 'flex-start' as const,
      paddingLeft: moderateScale(3),
      paddingRight: moderateScale(10),
      paddingVertical: moderateScale(3),
      gap: moderateScale(5),
    },
    textStyle: {
      fontSize: moderateScale(10),
      fontWeight: '600' as const,
    },
  },
  md: {
    iconSize: moderateScale(14),
    circleSize: moderateScale(30),
    imageCircleSize: moderateScale(26),
    imageInCircle: moderateScale(16),
    badgeStyle: {
      alignSelf: 'flex-start' as const,
      paddingLeft: moderateScale(4),
      paddingRight: moderateScale(12),
      paddingVertical: moderateScale(4),
      gap: moderateScale(6),
    },
    textStyle: {
      fontSize: moderateScale(12),
      fontWeight: '600' as const,
    },
  },
  lg: {
    iconSize: moderateScale(18),
    circleSize: moderateScale(40),
    imageCircleSize: moderateScale(34),
    imageInCircle: moderateScale(20),
    badgeStyle: {
      alignSelf: 'flex-start' as const,
      paddingLeft: moderateScale(5),
      paddingRight: moderateScale(16),
      paddingVertical: moderateScale(5),
      gap: moderateScale(8),
    },
    textStyle: {
      fontSize: moderateScale(14),
      fontWeight: '700' as const,
    },
  },
  wide: {
    iconSize: moderateScale(18),
    circleSize: moderateScale(36),
    imageCircleSize: moderateScale(32),
    imageInCircle: moderateScale(18),
    badgeStyle: {
      flex: 1,
      paddingLeft: moderateScale(6),
      paddingRight: moderateScale(16),
      paddingVertical: moderateScale(8),
      gap: moderateScale(8),
      borderRadius: moderateScale(24),
    },
    textStyle: {
      fontSize: moderateScale(13),
      fontWeight: '600' as const,
    },
  },
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: moderateScale(20),
  },
  iconCircle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageCircle: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default React.memo(TypeBadge);
