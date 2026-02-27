// PokemonDetail — Hero Section Sub-component
import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Spacing } from '@commons';
import { moderateScale, wp } from '@utils/responsive';
import { AppText, TypeBadge } from '@presentation/components';
import { formatPokemonId } from '@commons';
import type { Pokemon } from '@domain/entities/Pokemon';

interface HeroSectionProps {
  detail: Pokemon;
  accentColor: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({ detail, accentColor }) => (
  <View style={[styles.hero, { backgroundColor: accentColor }]}>
    <View style={styles.heroBgCircle} />
    {/* Pokéball watermark */}
    <View style={styles.pokeballWatermark}>
      <MaterialCommunityIcons name="pokeball" size={wp(200)} color="rgba(255,255,255,0.08)" />
    </View>
    {/* Type icons floating in background */}
    {detail.types.map((t, i) => (
      <Animated.View
        key={t.name}
        entering={FadeInDown.delay(300 + i * 100)
          .duration(400)
          .springify()}
        style={[
          styles.floatingTypeIcon,
          {
            top: moderateScale(12 + i * 34),
            right: moderateScale(16),
          },
        ]}
      >
        <TypeBadge type={t.name} iconOnly size="md" />
      </Animated.View>
    ))}
    <Animated.View entering={ZoomIn.delay(100).duration(500).springify().damping(12)}>
      <Image source={{ uri: detail.imageUrl }} style={styles.heroImage} resizeMode="contain" />
    </Animated.View>
    {/* ID badge */}
    <Animated.View entering={FadeInDown.delay(200).duration(300)} style={styles.idBadge}>
      <AppText variant="caption" color="rgba(255,255,255,0.8)">
        {formatPokemonId(detail.id)}
      </AppText>
    </Animated.View>
  </View>
);

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xl,
    borderBottomLeftRadius: moderateScale(32),
    borderBottomRightRadius: moderateScale(32),
    overflow: 'hidden',
  },
  heroBgCircle: {
    position: 'absolute',
    width: wp(250),
    height: wp(250),
    borderRadius: wp(125),
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  pokeballWatermark: {
    position: 'absolute',
    right: -wp(30),
    bottom: -wp(30),
    opacity: 1,
  },
  floatingTypeIcon: {
    position: 'absolute',
    zIndex: 1,
  },
  heroImage: {
    width: wp(220),
    height: wp(220),
    zIndex: 2,
  },
  idBadge: {
    position: 'absolute',
    top: moderateScale(12),
    left: moderateScale(16),
    backgroundColor: 'rgba(0,0,0,0.15)',
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(4),
    borderRadius: moderateScale(12),
  },
});

export default React.memo(HeroSection);
