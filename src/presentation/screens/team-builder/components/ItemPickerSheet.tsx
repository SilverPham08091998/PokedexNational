import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { GameItem } from '@domain/entities/GameData';
import { isMegaStone, isZCrystal } from '@domain/entities/TeamSlot';
import AppText from '@presentation/components/AppText';

interface Props {
  items: GameItem[];
  selectedItem: GameItem | null;
  hasMegaStoneInOtherSlot: boolean;
  hasZCrystalInOtherSlot: boolean;
  onSelect: (item: GameItem | null) => void;
  onClose: () => void;
}

const ITEM_HEIGHT = moderateScale(56);

const ItemPickerSheet: React.FC<Props> = ({
  items,
  selectedItem,
  hasMegaStoneInOtherSlot,
  hasZCrystalInOtherSlot,
  onSelect,
  onClose,
}) => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return items;
    return items.filter((i) => i.name.includes(q) || i.category.includes(q));
  }, [items, query]);

  const isDisabled = useCallback(
    (item: GameItem) => {
      if (selectedItem?.id === item.id) return false;
      if (hasMegaStoneInOtherSlot && isMegaStone(item)) return true;
      if (hasZCrystalInOtherSlot && isZCrystal(item)) return true;
      return false;
    },
    [selectedItem, hasMegaStoneInOtherSlot, hasZCrystalInOtherSlot],
  );

  const renderItem = ({ item }: { item: GameItem }) => {
    const disabled = isDisabled(item);
    const selected = selectedItem?.id === item.id;
    return (
      <TouchableOpacity
        style={[styles.row, selected && styles.rowSelected, disabled && styles.rowDisabled]}
        onPress={() => { onSelect(item); onClose(); }}
        disabled={disabled}
        activeOpacity={0.7}
      >
        {item.spriteUrl ? (
          <Image source={{ uri: item.spriteUrl }} style={styles.sprite} />
        ) : (
          <View style={styles.spritePlaceholder} />
        )}
        <View style={styles.info}>
          <AppText variant="body" style={[styles.name, disabled && styles.disabledText]}>
            {item.name.replace(/-/g, ' ')}
          </AppText>
          <AppText variant="caption" color={Colors.textSecondary}>
            {item.category}
            {isMegaStone(item) ? ' • Mega Stone' : ''}
            {isZCrystal(item) ? ' • Z-Crystal' : ''}
          </AppText>
        </View>
        {selected && (
          <AppText variant="caption" color={Colors.primary}>✓</AppText>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <AppText variant="h3">Choose Held Item</AppText>
        {selectedItem && (
          <TouchableOpacity onPress={() => { onSelect(null); onClose(); }}>
            <AppText variant="caption" color={Colors.error}>Remove</AppText>
          </TouchableOpacity>
        )}
      </View>
      <TextInput
        style={styles.search}
        placeholder="Search items..."
        placeholderTextColor={Colors.textSecondary}
        value={query}
        onChangeText={setQuery}
        autoCapitalize="none"
      />
      <FlatList
        data={filtered}
        keyExtractor={(i) => String(i.id)}
        renderItem={renderItem}
        getItemLayout={(_, index) => ({ length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index })}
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
    paddingVertical: Spacing.sm,
    height: ITEM_HEIGHT,
    gap: Spacing.sm,
  },
  rowSelected: { backgroundColor: Colors.primaryLight ?? '#EBF5FF' },
  rowDisabled: { opacity: 0.35 },
  sprite: { width: moderateScale(32), height: moderateScale(32) },
  spritePlaceholder: {
    width: moderateScale(32),
    height: moderateScale(32),
    backgroundColor: Colors.border ?? '#E5E5E5',
    borderRadius: moderateScale(4),
  },
  info: { flex: 1 },
  name: { textTransform: 'capitalize' },
  disabledText: { color: Colors.textSecondary },
});

export default React.memo(ItemPickerSheet);
