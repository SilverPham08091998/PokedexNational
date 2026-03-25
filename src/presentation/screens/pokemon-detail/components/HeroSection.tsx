// PokemonDetail — Hero Section Sub-component
// Only shows the colored gradient background + Pokemon image + type watermark
import React from 'react';
import { Image, StyleSheet } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { TypeImages } from '@commons';
import { moderateScale, wp } from '@utils/responsive';
import type { Pokemon } from '@domain/entities/Pokemon';

interface HeroSectionProps {
  detail: Pokemon;
  accentColor: string;
  accentLight: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({ detail, accentColor, accentLight }) => {
  const primaryType = detail.types[0]?.name ?? 'normal';
  const typeImage = TypeImages[primaryType];

  return (
    <LinearGradient
      colors={[accentLight, accentColor]}
      start={{ x: 0.3, y: 0 }}
      end={{ x: 0.7, y: 1 }}
      style={styles.hero}
    >
      {/* Type image watermark */}
      {typeImage && <Image source={typeImage} style={styles.typeWatermark} resizeMode="contain" />}

      {/* Pokemon image */}
      <Animated.View entering={ZoomIn.delay(150).duration(500).springify().damping(12)}>
        <Image source={{ uri: detail.imageUrl }} style={styles.heroImage} resizeMode="contain" />
      </Animated.View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: moderateScale(16),
    paddingBottom: moderateScale(24),
    borderBottomLeftRadius: moderateScale(32),
    borderBottomRightRadius: moderateScale(32),
    overflow: 'hidden',
    position: 'relative',
    minHeight: wp(220),
  },
  typeWatermark: {
    position: 'absolute',
    width: wp(180),
    height: wp(180),
    opacity: 0.12,
    right: -wp(10),
    top: -wp(10),
  },
  heroImage: {
    width: wp(200),
    height: wp(200),
    zIndex: 2,
  },
});

export default React.memo(HeroSection);
