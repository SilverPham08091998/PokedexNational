// Presentation - Region Screen (Region list)
import React, { useCallback } from 'react';
import { View, StyleSheet, FlatList, Image, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeInRight,
} from 'react-native-reanimated';
import { Colors, Spacing, TypeColors } from '@commons';
import { moderateScale, wp } from '@utils/responsive';
import { REGIONS, Region } from '@domain/entities/Region';
import { AppText, ScreenContainer } from '@presentation/components';
import { RegionStackScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import en from '@locales/en.json';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type Props = RegionStackScreenProps<ScreenName.RegionMain>;

// Region cover images — first Pokémon of each region
const getRegionCover = (region: Region): string =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${region.startId}.png`;

// Region accent colors (one per generation)
const REGION_COLORS: string[] = [
  TypeColors.fire, // Kanto  — Charmander vibes
  TypeColors.water, // Johto  — Totodile vibes
  TypeColors.grass, // Hoenn  — Treecko vibes
  TypeColors.steel, // Sinnoh — Dialga vibes
  TypeColors.electric, // Unova  — Zekrom vibes
  TypeColors.fairy, // Kalos  — Xerneas vibes
  TypeColors.psychic, // Alola  — Solgaleo vibes
  TypeColors.fighting, // Galar  — Urshifu vibes
  TypeColors.dragon, // Paldea — Koraidon vibes
];

// ─── Animated Region Card ──────────────────────────────

interface RegionCardAnimatedProps {
  region: Region;
  accent: string;
  pokemonCount: number;
  index: number;
  onPress: () => void;
}

const RegionCardAnimated: React.FC<RegionCardAnimatedProps> = ({
  region,
  accent,
  pokemonCount,
  index,
  onPress,
}) => {
  const cardScale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cardScale.value }],
  }));

  const handlePressIn = useCallback(() => {
    cardScale.value = withSpring(0.97, { damping: 15, stiffness: 400 });
  }, [cardScale]);

  const handlePressOut = useCallback(() => {
    cardScale.value = withSpring(1, { damping: 12, stiffness: 300 });
  }, [cardScale]);

  return (
    <AnimatedPressable
      entering={FadeInRight.delay(index * 80)
        .duration(400)
        .springify()
        .damping(14)}
      style={[styles.regionCard, { backgroundColor: accent }, animStyle]}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <View style={styles.bgCircle} />
      <View style={styles.regionInfo}>
        <AppText variant="caption" color="rgba(255,255,255,0.7)">
          {en.region_generation.replace('{gen}', region.id.toString())}
        </AppText>
        <AppText variant="h2" color={Colors.white} style={styles.regionName}>
          {region.name}
        </AppText>
        <AppText variant="bodySmall" color="rgba(255,255,255,0.8)">
          {en.region_pokemon_count.replace('{count}', pokemonCount.toString())}
        </AppText>
      </View>
      <Image
        source={{ uri: getRegionCover(region) }}
        style={styles.regionImage}
        resizeMode="contain"
      />
    </AnimatedPressable>
  );
};

const RegionScreen: React.FC<Props> = ({ navigation }) => {
  const handleRegionPress = (region: Region) => {
    navigation.navigate(ScreenName.RegionPokemon, {
      regionId: region.id,
      regionName: region.name,
    });
  };

  const renderRegionCard = ({ item, index }: { item: Region; index: number }) => {
    const accent = REGION_COLORS[index] ?? Colors.primary;
    const pokemonCount = item.endId - item.startId + 1;

    return (
      <RegionCardAnimated
        region={item}
        accent={accent}
        pokemonCount={pokemonCount}
        index={index}
        onPress={() => handleRegionPress(item)}
      />
    );
  };

  return (
    <ScreenContainer backgroundColor={Colors.background} statusBarStyle="dark-content">
      <FlatList
        data={REGIONS}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderRegionCard}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <AppText variant="h1" color={Colors.textPrimary}>
              {en.region_title}
            </AppText>
            <AppText variant="body" color={Colors.textSecondary} style={styles.headerDesc}>
              {en.region_desc}
            </AppText>
          </View>
        }
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  header: {
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  headerDesc: {
    marginTop: Spacing.xs,
  },
  regionCard: {
    flexDirection: 'row',
    borderRadius: moderateScale(20),
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    overflow: 'hidden',
    minHeight: moderateScale(140),
    alignItems: 'center',
  },
  bgCircle: {
    position: 'absolute',
    right: -moderateScale(20),
    top: -moderateScale(20),
    width: moderateScale(180),
    height: moderateScale(180),
    borderRadius: moderateScale(90),
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  regionInfo: {
    flex: 1,
    zIndex: 1,
  },
  regionName: {
    marginVertical: moderateScale(4),
  },
  regionImage: {
    width: wp(110),
    height: wp(110),
    marginLeft: Spacing.sm,
  },
});

export default RegionScreen;
