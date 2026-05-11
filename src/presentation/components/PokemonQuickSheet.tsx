import React, { useCallback, useMemo } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, formatPokemonId, formatPokemonName, Spacing, TypeColors, TypeColorsLight } from '@commons';
import { moderateScale, wp } from '@utils/responsive';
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
  const teamSlots = useAppSelector((s) => s.pokemon.teamSlots);
  const teamIds = useMemo(() => teamSlots.map((s) => s.pokemonId), [teamSlots]);

  const isInTeam = pokemon ? teamIds.includes(pokemon.id) : false;
  const isTeamFull = teamSlots.length >= TEAM_MAX_SIZE;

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
  const bgColor = TypeColors[primaryType] ?? Colors.primary;
  const bgLight = TypeColorsLight?.[primaryType] ?? bgColor;

  const teamActionLabel = isInTeam
    ? 'Remove from Team'
    : isTeamFull
      ? 'Team is Full (6/6)'
      : 'Add to Team';

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      snapPoints={['52%']}
      backgroundStyle={{ backgroundColor: bgColor }}
      hideHandle
    >
      {/* Banner — fills the rounded top */}
      <View style={styles.banner}>
        <Pressable style={styles.closeButton} onPress={onClose} hitSlop={12}>
          <Ionicons name="close-circle" size={moderateScale(28)} color="rgba(255,255,255,0.85)" />
        </Pressable>
        <Image source={{ uri: pokemon.imageUrl }} style={styles.image} resizeMode="contain" />
      </View>

      {/* White content card */}
      <View style={styles.card}>
        <View style={styles.handleBar} />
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
    paddingTop: Spacing.sm,
    paddingBottom: 0,
    minHeight: wp(160),
    justifyContent: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.md,
    zIndex: 10,
  },
  image: { width: wp(160), height: wp(160) },
  card: {
    flex: 1,
    backgroundColor: Colors.white,
    borderTopLeftRadius: moderateScale(24),
    borderTopRightRadius: moderateScale(24),
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xl,
  },
  handleBar: {
    width: moderateScale(40),
    height: moderateScale(4),
    borderRadius: moderateScale(2),
    backgroundColor: Colors.lightGray,
    alignSelf: 'center',
    marginBottom: Spacing.sm,
  },
  name: { marginTop: Spacing.xs, marginBottom: Spacing.sm },
  types: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.lg },
  teamButton: { marginTop: Spacing.sm },
  removeButton: { backgroundColor: Colors.error },
  disabledButton: { backgroundColor: Colors.lightGray },
});

export default React.memo(PokemonQuickSheet);
