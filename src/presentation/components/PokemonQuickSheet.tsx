// Presentation - Pokemon Quick Sheet (long-press bottom sheet with Add to Team action)
import React, { useCallback } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, formatPokemonId, formatPokemonName, Spacing, TypeColors } from '@commons';
import { moderateScale } from '@utils/responsive';
import { PokemonListItem } from '@domain/entities/Pokemon';
import { useAppDispatch, useAppSelector } from '@lib/hooks';
import { addToTeam, removeFromTeam, TEAM_MAX_SIZE } from '@redux/pokemon';
import BottomSheet from './BottomSheet';
import AppText from './AppText';
import TypeBadge from './TypeBadge';
import AppButton from './AppButton';

interface PokemonQuickSheetProps {
  pokemon: PokemonListItem | null;
  visible: boolean;
  onClose: () => void;
}

const PokemonQuickSheet: React.FC<PokemonQuickSheetProps> = ({ pokemon, visible, onClose }) => {
  const dispatch = useAppDispatch();
  const teamIds = useAppSelector((state) => state.pokemon.teamIds);

  const isInTeam = pokemon ? teamIds.includes(pokemon.id) : false;
  const isTeamFull = teamIds.length >= TEAM_MAX_SIZE;

  const handleTeamAction = useCallback(() => {
    if (!pokemon) return;
    if (isInTeam) {
      dispatch(removeFromTeam(pokemon.id));
    } else if (!isTeamFull) {
      dispatch(addToTeam(pokemon.id));
      onClose();
    }
  }, [pokemon, isInTeam, isTeamFull, dispatch, onClose]);

  if (!pokemon) return null;

  const primaryType = pokemon.types[0]?.name ?? 'normal';
  const bgColor = TypeColors[primaryType] ?? Colors.inputBackground;

  const teamActionLabel = isInTeam
    ? 'Remove from Team'
    : isTeamFull
      ? 'Team is Full (6/6)'
      : 'Add to Team';

  return (
    <BottomSheet visible={visible} onClose={onClose} snapPoints={['55%']}>
      {/* Header banner */}
      <View style={[styles.banner, { backgroundColor: bgColor }]}>
        <Image source={{ uri: pokemon.imageUrl }} style={styles.image} resizeMode="contain" />
        <View style={styles.closeButton}>
          <Pressable onPress={onClose} hitSlop={8}>
            <Ionicons name="close-circle" size={moderateScale(28)} color={Colors.white} />
          </Pressable>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <AppText variant="caption" color={Colors.textSecondary}>
          {formatPokemonId(pokemon.id)}
        </AppText>
        <AppText variant="h2" style={styles.name}>
          {formatPokemonName(pokemon.name)}
        </AppText>

        <View style={styles.types}>
          {pokemon.types.map((t) => (
            <TypeBadge key={t.name} type={t.name} size="md" />
          ))}
        </View>

        <AppButton
          title={teamActionLabel}
          onPress={handleTeamAction}
          disabled={isTeamFull && !isInTeam}
          style={[
            styles.teamButton,
            isInTeam && styles.removeButton,
            isTeamFull && !isInTeam && styles.disabledButton,
          ]}
        />
      </View>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  banner: {
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderTopLeftRadius: moderateScale(24),
    borderTopRightRadius: moderateScale(24),
  },
  image: {
    width: moderateScale(140),
    height: moderateScale(140),
  },
  closeButton: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.md,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  name: {
    marginTop: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  types: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  teamButton: {
    marginTop: Spacing.sm,
  },
  removeButton: {
    backgroundColor: Colors.error,
  },
  disabledButton: {
    backgroundColor: Colors.lightGray,
  },
});

export default React.memo(PokemonQuickSheet);
