import React, { useMemo, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Colors, Spacing, TypeColors, capitalizeType } from '@commons';
import { moderateScale } from '@utils/responsive';
import { PokemonMove } from '@domain/entities/Pokemon';
import { TEAM_MOVES_MAX } from '@domain/entities/TeamSlot';
import AppText from '@presentation/components/AppText';

interface Props {
  availableMoves: PokemonMove[];
  selectedMoves: PokemonMove[];
  onConfirm: (moves: PokemonMove[]) => void;
  onClose: () => void;
}

const ROW_HEIGHT = moderateScale(52);

const MoveSelectorSheet: React.FC<Props> = ({
  availableMoves,
  selectedMoves,
  onConfirm,
  onClose,
}) => {
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState<PokemonMove[]>(selectedMoves);

  const uniqueMoves = useMemo(() => {
    const seen = new Set<string>();
    return availableMoves.filter((m) => {
      if (seen.has(m.name)) return false;
      seen.add(m.name);
      return true;
    });
  }, [availableMoves]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return uniqueMoves;
    return uniqueMoves.filter((m) => m.name.includes(q));
  }, [uniqueMoves, query]);

  const toggle = (move: PokemonMove) => {
    const isSelected = picked.some((m) => m.name === move.name);
    if (isSelected) {
      setPicked((prev) => prev.filter((m) => m.name !== move.name));
    } else if (picked.length < TEAM_MOVES_MAX) {
      setPicked((prev) => [...prev, move]);
    }
  };

  const renderItem = ({ item }: { item: PokemonMove }) => {
    const selected = picked.some((m) => m.name === item.name);
    const full = picked.length >= TEAM_MOVES_MAX && !selected;
    return (
      <TouchableOpacity
        style={[styles.row, selected && styles.rowSelected, full && styles.rowDisabled]}
        onPress={() => toggle(item)}
        disabled={full}
        activeOpacity={0.7}
      >
        <View style={[styles.checkbox, selected && styles.checkboxSelected]}>
          {selected && <AppText variant="caption" color={Colors.white}>✓</AppText>}
        </View>
        <AppText variant="body" style={styles.moveName}>
          {item.name.replace(/-/g, ' ')}
        </AppText>
        <AppText variant="caption" color={Colors.textSecondary} style={styles.method}>
          {item.learnMethod}
        </AppText>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <AppText variant="h3">
          Select Moves ({picked.length}/{TEAM_MOVES_MAX})
        </AppText>
        <TouchableOpacity
          style={styles.confirmBtn}
          onPress={() => { onConfirm(picked); onClose(); }}
        >
          <AppText variant="caption" color={Colors.white}>Done</AppText>
        </TouchableOpacity>
      </View>
      <TextInput
        style={styles.search}
        placeholder="Search moves..."
        placeholderTextColor={Colors.textSecondary}
        value={query}
        onChangeText={setQuery}
        autoCapitalize="none"
      />
      <FlatList
        data={filtered}
        keyExtractor={(m) => m.name}
        renderItem={renderItem}
        getItemLayout={(_, i) => ({ length: ROW_HEIGHT, offset: ROW_HEIGHT * i, index: i })}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  confirmBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: moderateScale(8),
  },
  search: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.sm,
    height: moderateScale(40),
    backgroundColor: Colors.background,
    borderRadius: moderateScale(8),
    paddingHorizontal: Spacing.md,
    fontSize: moderateScale(14),
    color: Colors.text,
  },
  list: { paddingBottom: Spacing.xl },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    height: ROW_HEIGHT,
    gap: Spacing.sm,
  },
  rowSelected: { backgroundColor: Colors.primaryLight ?? '#EBF5FF' },
  rowDisabled: { opacity: 0.4 },
  checkbox: {
    width: moderateScale(22),
    height: moderateScale(22),
    borderRadius: moderateScale(4),
    borderWidth: 1.5,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  moveName: { flex: 1, textTransform: 'capitalize' },
  method: { textTransform: 'capitalize' },
});

export default React.memo(MoveSelectorSheet);
