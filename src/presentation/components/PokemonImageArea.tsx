// Presentation — Reusable Pokémon Image Area with type-gradient background
// Used in FavoritePokemonItem, and can be reused in any horizontal card layout.
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';
import { Ionicons } from '@expo/vector-icons';
import { Colors, TypeColors, TypeColorsLight, TypeImages } from '@commons';
import { moderateScale } from '@utils/responsive';

interface PokemonImageAreaProps {
  /** Primary type name (e.g. "fire", "water") */
  primaryType: string;
  /** URI of the Pokémon sprite */
  imageUrl: string;
  /** Show the heart badge overlay, default true */
  showHeart?: boolean;
  /** Width of the image area */
  width?: number;
  /** Height — defaults to filling parent */
  height?: number;
  /** Size of the Pokémon sprite image */
  imageSize?: number;
  /** Size of the type watermark icon */
  typeIconSize?: number;
  /** Border radius */
  borderRadius?: number;
}

const PokemonImageArea: React.FC<PokemonImageAreaProps> = ({
  primaryType,
  imageUrl,
  showHeart = true,
  width = moderateScale(145),
  height,
  imageSize = moderateScale(90),
  typeIconSize = moderateScale(100),
  borderRadius = moderateScale(20),
}) => {
  const bgColor = TypeColors[primaryType] ?? Colors.gray;
  const lightColor = TypeColorsLight[primaryType] ?? Colors.lightGray;
  const typeImage = TypeImages[primaryType];

  return (
    <View
      style={[
        styles.container,
        {
          width,
          backgroundColor: bgColor,
          borderRadius: borderRadius,
        },
        height != null ? { height } : undefined,
      ]}
    >
      {/* Type image as masked gradient decoration */}
      {typeImage && (
        <MaskedView
          style={[styles.typeImageMask, { width: typeIconSize, height: typeIconSize }]}
          maskElement={
            <Image
              source={typeImage}
              style={{ width: typeIconSize, height: typeIconSize }}
              resizeMode="contain"
            />
          }
        >
          <LinearGradient
            colors={['#ffffff', '#ffffff', lightColor, lightColor, bgColor, bgColor]}
            locations={[0, 0.15, 0.35, 0.55, 0.8, 1]}
            start={{ x: 0.45, y: 0.32 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
        </MaskedView>
      )}

      {/* Pokémon sprite */}
      <Image
        source={{ uri: imageUrl }}
        style={[styles.pokemonImage, { width: imageSize, height: imageSize }]}
        resizeMode="contain"
      />

      {/* Heart badge */}
      {showHeart && (
        <View style={styles.heartBadge}>
          <Ionicons name="heart-outline" size={moderateScale(14)} color={Colors.white} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  typeImageMask: {
    position: 'absolute',
    alignSelf: 'center',
    opacity: 0.7,
  },
  pokemonImage: {
    zIndex: 1,
  },
  heartBadge: {
    position: 'absolute',
    top: moderateScale(8),
    right: moderateScale(8),
    width: moderateScale(30),
    height: moderateScale(30),
    borderRadius: moderateScale(15),
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderWidth: moderateScale(1.5),
    borderColor: 'rgba(255,255,255,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
});

export default React.memo(PokemonImageArea);
