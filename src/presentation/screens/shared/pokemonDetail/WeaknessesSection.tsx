// PokemonDetail — Weaknesses Section Sub-component
import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { capitalizeType } from '@commons';
import { AppText, TypeBadge } from '@presentation/components';
import en from '@locales/en.json';

interface WeaknessesSectionProps {
  weaknesses: string[];
  accentColor: string;
}

const WeaknessesSection: React.FC<WeaknessesSectionProps> = ({ weaknesses, accentColor }) => (
  <Animated.View entering={FadeInUp.delay(650).duration(400)}>
    <AppText variant="h3" style={[styles.sectionTitle, { color: accentColor }]}>
      {en.pokemon_weaknesses}
    </AppText>
    <View style={styles.weaknessRow}>
      {weaknesses.map((w) => (
        <View key={w} style={styles.weaknessItem}>
          <TypeBadge type={w} iconOnly size="md" />
          <AppText variant="caption" color={Colors.textSecondary} style={styles.weaknessLabel}>
            {capitalizeType(w)}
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
  weaknessRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  weaknessItem: {
    alignItems: 'center',
    gap: moderateScale(4),
    minWidth: moderateScale(50),
  },
  weaknessLabel: {
    fontSize: moderateScale(10),
  },
});

export default React.memo(WeaknessesSection);
