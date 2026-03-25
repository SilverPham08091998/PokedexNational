// PokemonDetail — Stats Section Sub-component
import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { AppText } from '@presentation/components';
import AnimatedStatBar from './AnimatedStatBar';
import { STAT_LABELS, STAT_BAR_COLORS } from './constants';
import en from '@locales/en.json';

interface StatEntry {
  name: string;
  value: number;
}

interface StatsSectionProps {
  stats: StatEntry[];
  totalStats: number;
  accentColor: string;
}

const StatsSection: React.FC<StatsSectionProps> = ({ stats, totalStats, accentColor }) => (
  <Animated.View entering={FadeInUp.delay(500).duration(400)}>
    <AppText variant="h3" style={[styles.sectionTitle, { color: accentColor }]}>
      {en.pokemon_stats}
    </AppText>
    {stats.map((stat, i) => {
      const barColor = STAT_BAR_COLORS[stat.name] ?? accentColor;
      return (
        <View key={stat.name} style={styles.statRow}>
          <AppText variant="caption" color={accentColor} style={styles.statLabel}>
            {STAT_LABELS[stat.name] ?? stat.name}
          </AppText>
          <AppText variant="bodySmall" style={styles.statValue}>
            {stat.value}
          </AppText>
          <AnimatedStatBar value={stat.value} color={barColor} delay={600 + i * 80} />
        </View>
      );
    })}
    {/* Total row */}
    <View style={[styles.statRow, styles.statTotalRow]}>
      <AppText
        variant="caption"
        color={accentColor}
        style={[styles.statLabel, styles.statTotalLabel]}
      >
        TOT
      </AppText>
      <AppText variant="bodySmall" style={[styles.statValue, styles.statTotalValue]}>
        {totalStats}
      </AppText>
      <AnimatedStatBar value={totalStats / 6} color={accentColor} delay={600 + stats.length * 80} />
    </View>
  </Animated.View>
);

const styles = StyleSheet.create({
  sectionTitle: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.md,
    fontWeight: '700',
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: moderateScale(10),
  },
  statLabel: {
    width: moderateScale(36),
    fontWeight: '700',
  },
  statValue: {
    width: moderateScale(36),
    textAlign: 'right',
    fontWeight: '600',
    marginRight: Spacing.sm,
  },
  statTotalRow: {
    marginTop: Spacing.xs,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  statTotalLabel: {
    fontWeight: '800',
  },
  statTotalValue: {
    fontWeight: '800',
  },
});

export default React.memo(StatsSection);
