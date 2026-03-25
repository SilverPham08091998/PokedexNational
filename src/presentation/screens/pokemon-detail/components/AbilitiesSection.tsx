// PokemonDetail — Abilities Section Sub-component
import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { formatPokemonName } from '@commons';
import { AppText } from '@presentation/components';
import en from '@locales/en.json';

interface AbilitiesSectionProps {
  abilities: string[];
  accentColor: string;
  accentLight: string;
}

const AbilitiesSection: React.FC<AbilitiesSectionProps> = ({
  abilities,
  accentColor,
  accentLight,
}) => (
  <Animated.View entering={FadeInUp.delay(450).duration(400)}>
    <AppText variant="h3" style={[styles.sectionTitle, { color: accentColor }]}>
      {en.pokemon_abilities}
    </AppText>
    <View style={styles.abilitiesRow}>
      {abilities.map((ability) => (
        <View key={ability} style={[styles.abilityChip, { backgroundColor: accentLight }]}>
          <AppText variant="bodySmall" color={Colors.textPrimary} style={styles.abilityText}>
            {formatPokemonName(ability)}
          </AppText>
        </View>
      ))}
    </View>
  </Animated.View>
);

const styles = StyleSheet.create({
  sectionTitle: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.md,
    fontWeight: '700',
  },
  abilitiesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  abilityChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: moderateScale(20),
  },
  abilityText: {
    fontWeight: '500',
  },
});

export default React.memo(AbilitiesSection);
