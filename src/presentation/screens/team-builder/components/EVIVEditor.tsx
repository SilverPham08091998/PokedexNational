import React, { useCallback } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { Colors, Spacing } from '@commons';
import { moderateScale, wp } from '@utils/responsive';
import { EVStats, IVStats, EV_MAX_TOTAL, EV_MAX_STAT, IV_MAX_STAT, totalEVs } from '@domain/entities/TeamSlot';
import AppText from '@presentation/components/AppText';

interface Props {
  evs: EVStats;
  ivs: IVStats;
  onEVChange: (evs: EVStats) => void;
  onIVChange: (ivs: IVStats) => void;
}

type StatKey = keyof EVStats;

const STAT_LABELS: { key: StatKey; label: string }[] = [
  { key: 'hp', label: 'HP' },
  { key: 'atk', label: 'Atk' },
  { key: 'def', label: 'Def' },
  { key: 'spAtk', label: 'Sp.Atk' },
  { key: 'spDef', label: 'Sp.Def' },
  { key: 'spe', label: 'Spe' },
];

const EVIVEditor: React.FC<Props> = ({ evs, ivs, onEVChange, onIVChange }) => {
  const usedEVs = totalEVs(evs);
  const remaining = EV_MAX_TOTAL - usedEVs;
  const isOverLimit = usedEVs > EV_MAX_TOTAL;

  const handleEVChange = useCallback(
    (key: StatKey, raw: string) => {
      const value = Math.min(EV_MAX_STAT, Math.max(0, parseInt(raw || '0', 10) || 0));
      const next = { ...evs, [key]: value };
      if (totalEVs(next) <= EV_MAX_TOTAL) onEVChange(next);
    },
    [evs, onEVChange],
  );

  const handleIVChange = useCallback(
    (key: StatKey, raw: string) => {
      const value = Math.min(IV_MAX_STAT, Math.max(0, parseInt(raw || '0', 10) || 0));
      onIVChange({ ...ivs, [key]: value });
    },
    [ivs, onIVChange],
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <AppText variant="caption" color={Colors.textSecondary} style={styles.statLabel} />
        <AppText variant="caption" color={Colors.textSecondary} style={styles.inputLabel}>EV</AppText>
        <AppText variant="caption" color={Colors.textSecondary} style={styles.inputLabel}>IV</AppText>
      </View>

      {STAT_LABELS.map(({ key, label }) => (
        <View key={key} style={styles.row}>
          <AppText variant="caption" style={styles.statLabel}>{label}</AppText>
          <TextInput
            style={[styles.input, styles.evInput]}
            keyboardType="number-pad"
            maxLength={3}
            value={String(evs[key])}
            onChangeText={(v) => handleEVChange(key, v)}
            selectTextOnFocus
          />
          <TextInput
            style={[styles.input, styles.ivInput]}
            keyboardType="number-pad"
            maxLength={2}
            value={String(ivs[key])}
            onChangeText={(v) => handleIVChange(key, v)}
            selectTextOnFocus
          />
        </View>
      ))}

      <View style={styles.totalRow}>
        <AppText
          variant="caption"
          color={isOverLimit ? Colors.error : Colors.textSecondary}
        >
          Total EVs: {usedEVs} / {EV_MAX_TOTAL}
          {remaining > 0 ? ` (${remaining} remaining)` : ''}
        </AppText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingHorizontal: Spacing.lg },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  statLabel: {
    width: wp(60),
    fontSize: moderateScale(13),
  },
  inputLabel: {
    width: moderateScale(64),
    textAlign: 'center',
    marginHorizontal: Spacing.xs,
  },
  input: {
    height: moderateScale(36),
    width: moderateScale(64),
    backgroundColor: Colors.background,
    borderRadius: moderateScale(6),
    borderWidth: 1,
    borderColor: Colors.border ?? '#E5E5E5',
    textAlign: 'center',
    fontSize: moderateScale(14),
    color: Colors.text,
    marginHorizontal: Spacing.xs,
  },
  evInput: {},
  ivInput: {},
  totalRow: {
    marginTop: Spacing.sm,
    alignItems: 'flex-end',
  },
});

export default React.memo(EVIVEditor);
