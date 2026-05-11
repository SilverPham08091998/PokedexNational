import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Polygon, Line, Circle, Text as SvgText } from 'react-native-svg';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { EVStats, IVStats } from '@domain/entities/TeamSlot';
import { PokemonStat } from '@domain/entities/Pokemon';
import AppText from '@presentation/components/AppText';

// Reuse constants from PokemonDetail
const STAT_LABELS: Record<string, string> = {
  hp: 'HP',
  attack: 'ATK',
  defense: 'DEF',
  'special-attack': 'SpA',
  'special-defense': 'SpD',
  speed: 'SPD',
};

const STAT_COLORS: Record<string, string> = {
  hp: '#FF5959',
  attack: '#F5AC78',
  defense: '#FAE078',
  'special-attack': '#9DB7F5',
  'special-defense': '#A7DB8D',
  speed: '#FA92B2',
};

// EV key → pokemon stat name mapping
const EV_TO_STAT: Record<string, string> = {
  hp: 'hp',
  atk: 'attack',
  def: 'defense',
  spAtk: 'special-attack',
  spDef: 'special-defense',
  spe: 'speed',
};

const STAT_ORDER = ['hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed'];
const EV_ORDER: (keyof EVStats)[] = ['hp', 'atk', 'def', 'spAtk', 'spDef', 'spe'];

const MAX_DISPLAY = 300;
const SIZE = moderateScale(180);
const CENTER = SIZE / 2;
const RADIUS = SIZE * 0.38;
const NUM_SIDES = 6;

function hexPoint(index: number, fraction: number) {
  const angle = (Math.PI * 2 * index) / NUM_SIDES - Math.PI / 2;
  return {
    x: CENTER + RADIUS * fraction * Math.cos(angle),
    y: CENTER + RADIUS * fraction * Math.sin(angle),
  };
}

function hexPoints(fractions: number[]) {
  return fractions
    .map((f, i) => {
      const p = hexPoint(i, f);
      return `${p.x},${p.y}`;
    })
    .join(' ');
}

interface Props {
  baseStats: PokemonStat[];
  evs: EVStats;
  ivs: IVStats;
  accentColor: string;
}

const StatsRadarChart: React.FC<Props> = ({ baseStats, evs, ivs, accentColor }) => {
  const computed = useMemo(() => {
    return STAT_ORDER.map((statName, i) => {
      const base = baseStats.find((s) => s.name === statName)?.value ?? 0;
      const evKey = EV_ORDER[i];
      const evVal = evs[evKey] ?? 0;
      const ivVal = ivs[evKey] ?? 31;
      // Simplified stat formula (approximate, ignores nature/level)
      const total = Math.floor(((2 * base + ivVal + Math.floor(evVal / 4)) * 50) / 100 + 5);
      return {
        name: statName,
        label: STAT_LABELS[statName] ?? statName,
        base,
        total,
        color: STAT_COLORS[statName] ?? accentColor,
        fraction: Math.min(total / MAX_DISPLAY, 1),
        baseFraction: Math.min(base / MAX_DISPLAY, 1),
      };
    });
  }, [baseStats, evs, ivs]);

  const gridLevels = [0.25, 0.5, 0.75, 1];

  return (
    <View style={styles.container}>
      <Svg width={SIZE} height={SIZE}>
        {/* Grid rings */}
        {gridLevels.map((level) => (
          <Polygon
            key={level}
            points={hexPoints(Array(NUM_SIDES).fill(level))}
            fill="none"
            stroke={Colors.border ?? '#E5E5E5'}
            strokeWidth={0.8}
          />
        ))}

        {/* Axis lines */}
        {STAT_ORDER.map((_, i) => {
          const outer = hexPoint(i, 1);
          return (
            <Line
              key={i}
              x1={CENTER}
              y1={CENTER}
              x2={outer.x}
              y2={outer.y}
              stroke={Colors.border ?? '#E5E5E5'}
              strokeWidth={0.8}
            />
          );
        })}

        {/* Base stat polygon */}
        <Polygon
          points={hexPoints(computed.map((c) => c.baseFraction))}
          fill={`${accentColor}22`}
          stroke={accentColor}
          strokeWidth={1}
          strokeDasharray="3,2"
        />

        {/* Total stat polygon (base + EV/IV) */}
        <Polygon
          points={hexPoints(computed.map((c) => c.fraction))}
          fill={`${accentColor}44`}
          stroke={accentColor}
          strokeWidth={2}
        />

        {/* Vertex dots */}
        {computed.map((c, i) => {
          const p = hexPoint(i, c.fraction);
          return <Circle key={i} cx={p.x} cy={p.y} r={3} fill={c.color} />;
        })}

        {/* Labels */}
        {computed.map((c, i) => {
          const p = hexPoint(i, 1.22);
          return (
            <SvgText
              key={i}
              x={p.x}
              y={p.y}
              fontSize={moderateScale(9)}
              textAnchor="middle"
              alignmentBaseline="middle"
              fill={Colors.textSecondary ?? '#888'}
            >
              {c.label}
            </SvgText>
          );
        })}
      </Svg>

      {/* Stat values row */}
      <View style={styles.legend}>
        {computed.map((c) => (
          <View key={c.name} style={styles.legendItem}>
            <View style={[styles.dot, { backgroundColor: c.color }]} />
            <AppText variant="caption" style={styles.legendLabel}>{c.label}</AppText>
            <AppText variant="caption" style={styles.legendValue}>{c.total}</AppText>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: Spacing.sm },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 4, width: moderateScale(70) },
  dot: { width: moderateScale(8), height: moderateScale(8), borderRadius: 4 },
  legendLabel: { fontSize: moderateScale(10), color: Colors.textSecondary },
  legendValue: { fontSize: moderateScale(10), fontWeight: '600' },
});

export default React.memo(StatsRadarChart);
