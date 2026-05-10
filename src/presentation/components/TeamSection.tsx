// Presentation - Team Section (6-slot team grid for Profile screen)
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { PokemonListItem } from '@domain/entities/Pokemon';
import AppText from './AppText';
import TeamSlot from './TeamSlot';

interface TeamSectionProps {
  teamPokemon: (PokemonListItem | undefined)[];
  onSlotPress: (pokemon: PokemonListItem) => void;
}

const TEAM_SIZE = 6;

const TeamSection: React.FC<TeamSectionProps> = ({ teamPokemon, onSlotPress }) => {
  // Always render exactly 6 slots
  const slots = Array.from({ length: TEAM_SIZE }, (_, i) => teamPokemon[i]);

  return (
    <View style={styles.container}>
      <AppText variant="caption" color={Colors.textSecondary} style={styles.title}>
        MY TEAM
      </AppText>
      <View style={styles.card}>
        <View style={styles.grid}>
          {slots.map((pokemon, index) => (
            <TeamSlot
              key={pokemon ? pokemon.id : `empty-${index}`}
              pokemon={pokemon}
              slotIndex={index}
              onPress={onSlotPress}
            />
          ))}
        </View>
        {teamPokemon.length === 0 && (
          <AppText variant="caption" color={Colors.textSecondary} style={styles.hint}>
            Long-press any Pokémon to add it to your team
          </AppText>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: Spacing.md,
  },
  title: {
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.sm,
    paddingHorizontal: Spacing.xs,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: moderateScale(12),
    padding: Spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    justifyContent: 'space-between',
  },
  hint: {
    textAlign: 'center',
    marginTop: Spacing.sm,
    fontStyle: 'italic',
  },
});

export default React.memo(TeamSection);
