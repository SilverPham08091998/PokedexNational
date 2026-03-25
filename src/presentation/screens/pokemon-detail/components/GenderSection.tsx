// PokemonDetail — Gender Section Sub-component
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { AppText } from '@presentation/components';
import en from '@locales/en.json';

interface GenderSectionProps {
  genderRate: number; // -1 = genderless, 0-8 scale
  accentColor: string;
}

const MALE_COLOR = '#6390F0';
const FEMALE_COLOR = '#FA92B2';

const GenderSection: React.FC<GenderSectionProps> = ({ genderRate, accentColor: _accentColor }) => {
  if (genderRate === -1) {
    return (
      <Animated.View entering={FadeInUp.delay(500).duration(400)}>
        <AppText variant="caption" color={Colors.textSecondary} style={styles.sectionLabel}>
          {en.pokemon_gender}
        </AppText>
        <AppText variant="body" color={Colors.textSecondary} style={styles.genderless}>
          {en.pokemon_genderless}
        </AppText>
      </Animated.View>
    );
  }

  const femalePercent = (genderRate / 8) * 100;
  const malePercent = 100 - femalePercent;

  return (
    <Animated.View entering={FadeInUp.delay(500).duration(400)} style={styles.container}>
      <AppText variant="caption" color={Colors.textSecondary} style={styles.sectionLabel}>
        {en.pokemon_gender}
      </AppText>

      {/* Percentage labels */}
      <View style={styles.labelsRow}>
        <AppText variant="bodySmall" color={MALE_COLOR} style={styles.percentText}>
          ♂ {malePercent.toFixed(1)}%
        </AppText>
        <AppText variant="bodySmall" color={FEMALE_COLOR} style={styles.percentText}>
          ♀ {femalePercent.toFixed(1)}%
        </AppText>
      </View>

      {/* Progress bar */}
      <View style={styles.barContainer}>
        <View style={[styles.barSegment, { flex: malePercent, backgroundColor: MALE_COLOR }]} />
        <View style={[styles.barSegment, { flex: femalePercent, backgroundColor: FEMALE_COLOR }]} />
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: Spacing.md,
  },
  sectionLabel: {
    fontSize: moderateScale(11),
    textTransform: 'uppercase',
    textAlign: 'center',
    marginBottom: Spacing.xs,
    marginTop: Spacing.md,
  },
  genderless: {
    textAlign: 'center',
  },
  labelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  percentText: {
    fontWeight: '600',
    fontSize: moderateScale(12),
  },
  barContainer: {
    flexDirection: 'row',
    height: moderateScale(8),
    borderRadius: moderateScale(4),
    overflow: 'hidden',
    backgroundColor: Colors.lightGray,
  },
  barSegment: {
    height: '100%',
  },
});

export default React.memo(GenderSection);
