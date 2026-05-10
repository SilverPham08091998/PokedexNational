// PokemonDetail — Moves Section Sub-component
// Shows TM/HM + Level-up moves with tabs, cross-referenced with gameData machines
import React, { useCallback, useMemo, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Colors, formatPokemonName, Spacing, TypeColors } from '@commons';
import { moderateScale } from '@utils/responsive';
import { AppText } from '@presentation/components';
import { PokemonMove } from '@domain/entities/Pokemon';
import { Machine } from '@domain/entities/GameData';
import en from '@locales/en.json';

type MoveTab = 'tm_hm' | 'level-up' | 'egg' | 'tutor';

interface MovesSectionProps {
  moves: PokemonMove[];
  machines: Machine[];
  accentColor: string;
  /** Latest version group to default filter to */
  latestVersionGroup?: string;
}

/** Enriched move for display */
interface DisplayMove {
  name: string;
  learnMethod: string;
  levelLearnedAt: number;
  machineName: string | null;
  moveType: string | null;
}

const TAB_CONFIG: { key: MoveTab; label: string }[] = [
  { key: 'tm_hm', label: en.pokemon_tm_hm },
  { key: 'level-up', label: en.pokemon_level_up_moves },
  { key: 'egg', label: en.pokemon_egg_moves },
  { key: 'tutor', label: en.pokemon_tutor_moves },
];

const MovesSection: React.FC<MovesSectionProps> = ({
  moves,
  machines,
  accentColor,
  latestVersionGroup,
}) => {
  const [activeTab, setActiveTab] = useState<MoveTab>('tm_hm');

  // Build a lookup: moveName -> Machine[] for quick cross-reference
  const machineByMove = useMemo(() => {
    const map = new Map<string, Machine[]>();
    for (const m of machines) {
      const list = map.get(m.moveName) || [];
      list.push(m);
      map.set(m.moveName, list);
    }
    return map;
  }, [machines]);

  // Determine latest version group from moves if not provided
  const versionGroup = useMemo(() => {
    if (latestVersionGroup) return latestVersionGroup;
    // Pick the last version group that appears in moves
    const vgs = [...new Set(moves.map((m) => m.versionGroup))];
    return vgs[vgs.length - 1] || '';
  }, [latestVersionGroup, moves]);

  // Filter moves by active tab and latest version group, then enrich with machine data
  const displayMoves = useMemo((): DisplayMove[] => {
    let filtered: PokemonMove[];

    if (activeTab === 'tm_hm') {
      filtered = moves.filter((m) => m.learnMethod === 'machine');
    } else {
      filtered = moves.filter((m) => m.learnMethod === activeTab);
    }
    // De-duplicate by move name
    const seen = new Set<string>();
    const unique: PokemonMove[] = [];
    for (const m of filtered) {
      if (!seen.has(m.name)) {
        seen.add(m.name);
        unique.push(m);
      }
    }

    // Sort: level-up by level, others alphabetically
    if (activeTab === 'level-up') {
      unique.sort((a, b) => a.levelLearnedAt - b.levelLearnedAt || a.name.localeCompare(b.name));
    } else {
      unique.sort((a, b) => a.name.localeCompare(b.name));
    }

    return unique.map((m) => {
      const machineList = machineByMove.get(m.name);
      // Find the machine for the current version group, fallback to any
      const machine =
        machineList?.find((mc) => mc.versionGroup === versionGroup) ?? machineList?.[0];
      return {
        name: m.name,
        learnMethod: m.learnMethod,
        levelLearnedAt: m.levelLearnedAt,
        machineName: machine?.machineName ?? m.machineName,
        moveType: machine?.moveType ?? null,
      };
    });
  }, [moves, activeTab, versionGroup, machineByMove]);

  // Count moves per tab for badge
  const tabCounts = useMemo(() => {
    const vgMoves = moves.filter((m) => m.versionGroup === versionGroup);
    const unique = (method: string) => {
      const names = new Set<string>();
      vgMoves.filter((m) => m.learnMethod === method).forEach((m) => names.add(m.name));
      return names.size;
    };
    return {
      tm_hm: unique('machine'),
      'level-up': unique('level-up'),
      egg: unique('egg'),
      tutor: unique('tutor'),
    };
  }, [moves, versionGroup]);

  const handleTabPress = useCallback((tab: MoveTab) => {
    setActiveTab(tab);
  }, []);

  if (moves.length === 0) {
    return null;
  }

  return (
    <Animated.View entering={FadeInUp.delay(700).duration(400)}>
      <AppText variant="h3" style={[styles.sectionTitle, { color: accentColor }]}>
        {en.pokemon_moves}
      </AppText>

      {/* Version group label */}
      <AppText variant="caption" color={Colors.textSecondary} style={styles.versionLabel}>
        {formatPokemonName(versionGroup)}
      </AppText>

      {/* Tabs */}
      <View style={styles.tabsRow}>
        {TAB_CONFIG.map(({ key, label }) => {
          const isActive = activeTab === key;
          const count = tabCounts[key];
          return (
            <TouchableOpacity
              key={key}
              onPress={() => handleTabPress(key)}
              style={[
                styles.tab,
                isActive && { backgroundColor: accentColor, borderColor: accentColor },
              ]}
              activeOpacity={0.7}
            >
              <AppText variant="caption" style={[styles.tabText, isActive && styles.tabTextActive]}>
                {label} {count > 0 ? `(${count})` : ''}
              </AppText>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Moves list */}
      {displayMoves.length === 0 ? (
        <AppText variant="bodySmall" color={Colors.textSecondary} style={styles.emptyText}>
          {en.pokemon_no_moves}
        </AppText>
      ) : (
        <View style={styles.movesList}>
          {/* Header row */}
          <View style={styles.moveRow}>
            <AppText variant="caption" color={Colors.textSecondary} style={styles.colName}>
              {en.pokemon_move_name}
            </AppText>
            {activeTab === 'tm_hm' && (
              <AppText variant="caption" color={Colors.textSecondary} style={styles.colTm}>
                TM/HM
              </AppText>
            )}
            {activeTab === 'level-up' && (
              <AppText variant="caption" color={Colors.textSecondary} style={styles.colLevel}>
                {en.pokemon_move_level}
              </AppText>
            )}
          </View>

          {/* Move items */}
          {displayMoves.map((move, index) => (
            <MoveRow
              key={`${move.name}-${index}`}
              move={move}
              activeTab={activeTab}
              isEven={index % 2 === 0}
            />
          ))}
        </View>
      )}
    </Animated.View>
  );
};

// ─── Move Row Component ─────────────────────────────────

interface MoveRowProps {
  move: DisplayMove;
  activeTab: MoveTab;
  isEven: boolean;
}

const MoveRow: React.FC<MoveRowProps> = React.memo(function MoveRow({ move, activeTab, isEven }) {
  const tmLabel = move.machineName ? move.machineName.toUpperCase().replace(/-/g, '') : '—';

  return (
    <View style={[styles.moveRow, isEven && styles.moveRowEven]}>
      <View style={styles.colName}>
        <AppText variant="bodySmall" style={styles.moveName}>
          {formatPokemonName(move.name)}
        </AppText>
      </View>
      {activeTab === 'tm_hm' && (
        <View style={styles.colTm}>
          <View
            style={[
              styles.tmBadge,
              {
                backgroundColor: tmLabel.startsWith('HM')
                  ? (TypeColors.fighting ?? '#CE416B')
                  : (TypeColors.steel ?? '#5A8EA2'),
              },
            ]}
          >
            <AppText variant="caption" color={Colors.white} style={styles.tmText}>
              {tmLabel}
            </AppText>
          </View>
        </View>
      )}
      {activeTab === 'level-up' && (
        <AppText variant="bodySmall" color={Colors.textSecondary} style={styles.colLevel}>
          {move.levelLearnedAt > 0 ? `Lv. ${move.levelLearnedAt}` : '—'}
        </AppText>
      )}
    </View>
  );
});

// ─── Styles ─────────────────────────────────────────────

const styles = StyleSheet.create({
  sectionTitle: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.xs,
    fontWeight: '700',
  },
  versionLabel: {
    marginBottom: Spacing.sm,
    fontStyle: 'italic',
  },
  tabsRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
    marginBottom: Spacing.md,
    flexWrap: 'wrap',
  },
  tab: {
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(6),
    borderRadius: moderateScale(16),
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  tabText: {
    fontSize: moderateScale(11),
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  tabTextActive: {
    color: Colors.white,
  },
  emptyText: {
    textAlign: 'center',
    marginVertical: Spacing.lg,
  },
  movesList: {
    borderRadius: moderateScale(12),
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  moveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  moveRowEven: {
    backgroundColor: Colors.inputBackground ?? '#F5F5F5',
  },
  colName: {
    flex: 1,
  },
  colTm: {
    width: moderateScale(70),
    alignItems: 'center',
  },
  colLevel: {
    width: moderateScale(60),
    textAlign: 'right',
  },
  moveName: {
    fontWeight: '500',
  },
  tmBadge: {
    paddingHorizontal: moderateScale(8),
    paddingVertical: moderateScale(3),
    borderRadius: moderateScale(8),
  },
  tmText: {
    fontSize: moderateScale(10),
    fontWeight: '700',
  },
});

export default React.memo(MovesSection);
