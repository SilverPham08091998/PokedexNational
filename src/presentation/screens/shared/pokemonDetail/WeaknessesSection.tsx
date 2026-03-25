// PokemonDetail — Weaknesses Section Sub-component
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Spacing } from '@commons';
import { AppText, TypeBadge } from '@presentation/components';
import en from '@locales/en.json';

interface WeaknessesSectionProps {
  weaknesses: string[];
  accentColor: string;
}

const WeaknessesSection: React.FC<WeaknessesSectionProps> = ({ weaknesses, accentColor }) => {
  // Build 2-column rows
  const rows: string[][] = [];
  for (let i = 0; i < weaknesses.length; i += 2) {
    rows.push(weaknesses.slice(i, i + 2));
  }

  return (
    <Animated.View entering={FadeInUp.delay(650).duration(400)}>
      <AppText variant="h3" style={[styles.sectionTitle, { color: accentColor }]}>
        {en.pokemon_weaknesses}
      </AppText>
      <View style={styles.grid}>
        {rows.map((row, rowIdx) => (
          <View key={rowIdx} style={styles.gridRow}>
            {row.map((w) => (
              <View key={w} style={styles.gridItem}>
                <TypeBadge type={w} size="wide" />
              </View>
            ))}
            {/* Fill empty space if odd number */}
            {row.length === 1 && <View style={styles.gridItem} />}
          </View>
        ))}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  sectionTitle: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.md,
    fontWeight: '700',
  },
  grid: {
    gap: Spacing.sm,
  },
  gridRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  gridItem: {
    flex: 1,
  },
});

export default React.memo(WeaknessesSection);
