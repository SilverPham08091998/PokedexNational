// PokemonDetail — Category & Ability Section Sub-component
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Colors, formatPokemonName, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { AppText } from '@presentation/components';
import en from '@locales/en.json';

interface CategoryAbilitySectionProps {
  category: string;
  ability: string;
  accentColor: string;
}

const CategoryAbilitySection: React.FC<CategoryAbilitySectionProps> = ({
  category,
  ability,
  accentColor: _accentColor,
}) => (
  <Animated.View entering={FadeInUp.delay(400).duration(400)} style={styles.row}>
    {/* Category card */}
    <View style={styles.card}>
      <AppText variant="caption" color={Colors.textSecondary} style={styles.cardLabel}>
        {en.pokemon_category}
      </AppText>
      <AppText variant="body" style={styles.cardValue}>
        {category || '—'}
      </AppText>
    </View>

    {/* Ability card */}
    <View style={styles.card}>
      <AppText variant="caption" color={Colors.textSecondary} style={styles.cardLabel}>
        {en.pokemon_ability}
      </AppText>
      <AppText variant="body" style={styles.cardValue}>
        {ability ? formatPokemonName(ability) : '—'}
      </AppText>
    </View>
  </Animated.View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  card: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Colors.inputBackground,
    borderRadius: moderateScale(16),
    paddingVertical: Spacing.md,
    gap: moderateScale(4),
  },
  cardLabel: {
    fontSize: moderateScale(11),
    textTransform: 'uppercase',
  },
  cardValue: {
    fontWeight: '600',
  },
});

export default React.memo(CategoryAbilitySection);
