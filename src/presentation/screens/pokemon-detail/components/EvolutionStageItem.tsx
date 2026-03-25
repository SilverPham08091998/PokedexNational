// PokemonDetail — Single Evolution Stage Row
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import {
  Colors,
  formatPokemonId,
  formatPokemonName,
  Spacing,
  TypeColors,
  TypeColorsLight,
} from '@commons';
import { moderateScale } from '@utils/responsive';
import { AppText, PokemonImageArea, TypeBadge } from '@presentation/components';
import type { EvolutionStage } from '@domain/entities/Pokemon';

interface EvolutionStageItemProps {
  stage: EvolutionStage;
  onPress: (id: number) => void;
}

const IMAGE_AREA_WIDTH = moderateScale(100);
const IMAGE_SIZE = moderateScale(60);
const CARD_RADIUS = moderateScale(20);
const TYPE_ICON_SIZE = moderateScale(80);

const EvolutionStageItem: React.FC<EvolutionStageItemProps> = ({ stage, onPress }) => {
  const primaryType = stage.types[0]?.name ?? 'normal';
  const typeColorLight = TypeColorsLight[primaryType] ?? Colors.inputBackground;
  const typeColor = TypeColors[primaryType];

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          backgroundColor: typeColorLight,
          borderColor: typeColor,
          borderWidth: moderateScale(0.2),
        },
      ]}
      onPress={() => onPress(stage.id)}
      activeOpacity={0.7}
    >
      {/* Circular avatar with colored bg */}
      <PokemonImageArea
        primaryType={primaryType}
        imageUrl={stage.imageUrl}
        width={IMAGE_AREA_WIDTH}
        height={IMAGE_AREA_WIDTH}
        imageSize={IMAGE_SIZE}
        typeIconSize={TYPE_ICON_SIZE}
        borderRadius={CARD_RADIUS}
        showHeart={false}
      />

      {/* Name + ID */}
      <View style={styles.info}>
        <AppText variant="body" style={styles.name}>
          {formatPokemonName(stage.name)}
        </AppText>
        <AppText variant="caption" color={Colors.textSecondary}>
          {formatPokemonId(stage.id)}
        </AppText>
        {/* Type badge circles */}
        <View style={styles.types}>
          {stage.types.map((t) => (
            <TypeBadge key={t.name} type={t.name} size="sm" />
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.inputBackground,
    gap: Spacing.md,
    borderRadius: CARD_RADIUS,
  },
  info: {
    flex: 1,
  },
  name: {
    fontWeight: '700',
    fontSize: moderateScale(14),
  },
  types: {
    flexDirection: 'row',
    gap: moderateScale(4),
    marginTop: moderateScale(4),
  },
});

export default React.memo(EvolutionStageItem);
