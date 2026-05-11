import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Colors,
  formatPokemonName,
  Spacing,
  TypeColors,
  TypeColorsLight,
  TypeImages,
} from '@commons';
import { moderateScale, wp } from '@utils/responsive';
import { useAppDispatch, useAppSelector } from '@lib/hooks';
import {
  fetchPokemonDetailRequest,
  setSlotItem,
  setSlotMoves,
  setSlotEVs,
  setSlotIVs,
} from '@redux/pokemon';
import { fetchItemsRequest } from '@redux/gameData';
import { ProfileStackScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import AppText from '@presentation/components/AppText';
import TypeBadge from '@presentation/components/TypeBadge';
import BottomSheet from '@presentation/components/BottomSheet';
import { TEAM_MOVES_MAX, isMegaStone, isZCrystal } from '@domain/entities/TeamSlot';
import { GameItem } from '@domain/entities/GameData';
import { PokemonMove } from '@domain/entities/Pokemon';
import { ItemPickerSheet, MoveSelectorSheet, EVIVEditor } from '../components';
import StatsRadarChart from '../components/StatsRadarChart';

type Props = ProfileStackScreenProps<ScreenName.TeamBuilder>;

const TeamBuilderScreen: React.FC<Props> = ({ route, navigation }) => {
  const { slotIndex, pokemonId } = route.params;
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();

  const slot = useAppSelector((s) => s.pokemon.teamSlots[slotIndex]);
  const pokemon = useAppSelector((s) => s.pokemon.pokemonDetails[pokemonId]);
  const allItems = useAppSelector((s) => s.gameData.items);
  const isLoadingItems = useAppSelector((s) => s.gameData.isLoadingItems);
  const allSlots = useAppSelector((s) => s.pokemon.teamSlots);

  const [itemSheetVisible, setItemSheetVisible] = useState(false);
  const [moveSheetVisible, setMoveSheetVisible] = useState(false);
  const [abilitySheetVisible, setAbilitySheetVisible] = useState(false);

  useEffect(() => {
    if (!pokemon) dispatch(fetchPokemonDetailRequest(pokemonId));
  }, [pokemonId, pokemon, dispatch]);

  useEffect(() => {
    if (allItems.length === 0 && !isLoadingItems) dispatch(fetchItemsRequest());
  }, [allItems.length, isLoadingItems, dispatch]);

  const primaryType = pokemon?.types[0]?.name ?? 'normal';
  const typeColor = TypeColors[primaryType] ?? Colors.primary;
  const typeColorLight = TypeColorsLight[primaryType] ?? Colors.primary;
  const typeImage = TypeImages[primaryType];

  const hasMegaStoneInOtherSlot = useMemo(
    () => allSlots.some((s, i) => i !== slotIndex && s.heldItem && isMegaStone(s.heldItem)),
    [allSlots, slotIndex],
  );

  const hasZCrystalInOtherSlot = useMemo(
    () => allSlots.some((s, i) => i !== slotIndex && s.heldItem && isZCrystal(s.heldItem)),
    [allSlots, slotIndex],
  );

  const handleSelectItem = useCallback(
    (item: GameItem | null) => {
      dispatch(setSlotItem(slotIndex, item));
      setItemSheetVisible(false);
    },
    [dispatch, slotIndex],
  );

  const handleConfirmMoves = useCallback(
    (moves: PokemonMove[]) => {
      dispatch(setSlotMoves(slotIndex, moves));
      setMoveSheetVisible(false);
    },
    [dispatch, slotIndex],
  );

  if (!slot) return null;

  const pokemonName = pokemon
    ? pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)
    : `Pokémon #${pokemonId}`;

  const abilities: string[] = pokemon?.abilities ?? [];

  return (
    <View style={styles.root}>
      {/* Header: LinearGradient covering status bar */}
      <LinearGradient
        colors={[typeColorLight, typeColor]}
        start={{ x: 0.3, y: 0 }}
        end={{ x: 0.7, y: 1 }}
        style={[styles.header, { paddingTop: insets.top + Spacing.sm }]}
      >
        {typeImage && (
          <Image source={typeImage} style={styles.typeWatermark} resizeMode="contain" />
        )}

        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} activeOpacity={0.7}>
          <AppText variant="body" color={Colors.white}>← Back</AppText>
        </TouchableOpacity>

        <View style={styles.headerContent}>
          {pokemon ? (
            <Image source={{ uri: pokemon.imageUrl }} style={styles.sprite} resizeMode="contain" />
          ) : (
            <View style={styles.spritePlaceholder}>
              <ActivityIndicator color={Colors.white} />
            </View>
          )}

          <View style={styles.nameBlock}>
            {pokemon ? (
              <>
                <AppText variant="h2" color={Colors.white}>{pokemonName}</AppText>
                <View style={styles.types}>
                  {pokemon.types.map((t) => (
                    <TypeBadge key={t.name} type={t.name} />
                  ))}
                </View>
              </>
            ) : (
              <>
                <View style={styles.skeletonName} />
                <View style={styles.skeletonBadge} />
              </>
            )}
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + Spacing.xxl }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Abilities */}
        <View style={styles.section}>
          <AppText variant="caption" color={Colors.textSecondary} style={styles.sectionLabel}>
            ABILITY
          </AppText>
          <View style={styles.card}>
            {!pokemon ? (
              <View style={styles.skeletonLine} />
            ) : abilities.length === 0 ? (
              <AppText variant="body" color={Colors.textSecondary}>—</AppText>
            ) : abilities.length === 1 ? (
              <AppText variant="body" style={styles.capitalize}>
                {formatPokemonName(abilities[0])}
              </AppText>
            ) : (
              <Pressable
                style={styles.abilityRow}
                onPress={() => setAbilitySheetVisible(true)}
                android_ripple={{ color: typeColorLight }}
              >
                <AppText variant="body" style={styles.capitalize}>
                  {formatPokemonName(abilities[0])}
                </AppText>
                <AppText variant="caption" color={typeColor} style={styles.abilityMore}>
                  +{abilities.length - 1} more ›
                </AppText>
              </Pressable>
            )}
          </View>
        </View>

        {/* Held Item */}
        <View style={styles.section}>
          <AppText variant="caption" color={Colors.textSecondary} style={styles.sectionLabel}>
            HELD ITEM
          </AppText>
          <TouchableOpacity
            style={styles.card}
            onPress={() => setItemSheetVisible(true)}
            activeOpacity={0.8}
          >
            {slot.heldItem ? (
              <View style={styles.itemRow}>
                {slot.heldItem.spriteUrl ? (
                  <Image source={{ uri: slot.heldItem.spriteUrl }} style={styles.itemSprite} />
                ) : null}
                <View style={styles.itemInfo}>
                  <AppText variant="body" style={styles.capitalize}>
                    {slot.heldItem.name.replace(/-/g, ' ')}
                  </AppText>
                  <AppText variant="caption" color={Colors.textSecondary}>
                    {slot.heldItem.category}
                  </AppText>
                </View>
                <AppText variant="caption" color={typeColor} style={styles.actionLabel}>
                  Change ›
                </AppText>
              </View>
            ) : (
              <View style={styles.emptyRow}>
                <AppText variant="body" color={Colors.textSecondary}>
                  Tap to choose an item…
                </AppText>
                <AppText variant="caption" color={typeColor}>Select ›</AppText>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Moves */}
        <View style={styles.section}>
          <AppText variant="caption" color={Colors.textSecondary} style={styles.sectionLabel}>
            MOVES ({slot.moves.length}/{TEAM_MOVES_MAX})
          </AppText>
          <View style={styles.card}>
            {slot.moves.map((move, idx) => (
              <View
                key={move.name}
                style={[styles.moveRow, idx === slot.moves.length - 1 && styles.moveRowLast]}
              >
                <AppText variant="body" style={styles.capitalize}>
                  {move.name.replace(/-/g, ' ')}
                </AppText>
                <AppText variant="caption" color={Colors.textSecondary}>
                  {move.learnMethod}
                </AppText>
              </View>
            ))}
            <TouchableOpacity
              style={[styles.editMovesBtn, { borderColor: typeColor }]}
              onPress={() => setMoveSheetVisible(true)}
              activeOpacity={0.7}
            >
              <AppText variant="caption" color={typeColor}>
                {slot.moves.length === 0 ? '+ Add Moves' : 'Edit Moves'}
              </AppText>
            </TouchableOpacity>
          </View>
        </View>

        {/* EV / IV with Radar Chart */}
        <View style={styles.section}>
          <AppText variant="caption" color={Colors.textSecondary} style={styles.sectionLabel}>
            EV / IV
          </AppText>
          <View style={styles.card}>
            {pokemon?.stats && (
              <StatsRadarChart
                baseStats={pokemon.stats}
                evs={slot.evs}
                ivs={slot.ivs}
                accentColor={typeColor}
              />
            )}
            <EVIVEditor
              evs={slot.evs}
              ivs={slot.ivs}
              onEVChange={(evs) => dispatch(setSlotEVs(slotIndex, evs))}
              onIVChange={(ivs) => dispatch(setSlotIVs(slotIndex, ivs))}
            />
          </View>
        </View>
      </ScrollView>

      {/* Abilities BottomSheet */}
      <BottomSheet
        visible={abilitySheetVisible}
        onClose={() => setAbilitySheetVisible(false)}
        snapPoints={['40%']}
      >
        <View style={styles.sheetContent}>
          <AppText variant="h3" style={styles.sheetTitle}>Abilities</AppText>
          {abilities.map((ability, idx) => (
            <View
              key={ability}
              style={[styles.abilityChip, { backgroundColor: typeColorLight }]}
            >
              <AppText variant="body" style={[styles.capitalize, styles.abilityChipText]}>
                {formatPokemonName(ability)}
              </AppText>
              {idx === abilities.length - 1 && abilities.length > 1 && (
                <AppText variant="caption" color={Colors.textSecondary}> · Hidden</AppText>
              )}
            </View>
          ))}
        </View>
      </BottomSheet>

      {/* Item Picker BottomSheet */}
      <BottomSheet
        visible={itemSheetVisible}
        onClose={() => setItemSheetVisible(false)}
        snapPoints={['85%']}
      >
        <ItemPickerSheet
          items={allItems}
          selectedItem={slot.heldItem}
          hasMegaStoneInOtherSlot={hasMegaStoneInOtherSlot}
          hasZCrystalInOtherSlot={hasZCrystalInOtherSlot}
          onSelect={handleSelectItem}
          onClose={() => setItemSheetVisible(false)}
        />
      </BottomSheet>

      {/* Move Selector BottomSheet */}
      <BottomSheet
        visible={moveSheetVisible}
        onClose={() => setMoveSheetVisible(false)}
        snapPoints={['85%']}
      >
        <MoveSelectorSheet
          availableMoves={pokemon?.moves ?? []}
          selectedMoves={slot.moves}
          onConfirm={handleConfirmMoves}
          onClose={() => setMoveSheetVisible(false)}
        />
      </BottomSheet>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: {
    paddingBottom: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    overflow: 'hidden',
  },
  typeWatermark: {
    position: 'absolute',
    width: wp(180),
    height: wp(180),
    opacity: 0.12,
    right: -wp(10),
    top: -wp(10),
  },
  backBtn: { marginBottom: Spacing.sm },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  sprite: {
    width: moderateScale(90),
    height: moderateScale(90),
  },
  spritePlaceholder: {
    width: moderateScale(90),
    height: moderateScale(90),
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameBlock: { flex: 1, gap: Spacing.xs },
  types: { flexDirection: 'row', gap: Spacing.xs },
  skeletonName: {
    width: moderateScale(120),
    height: moderateScale(22),
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: moderateScale(6),
  },
  skeletonBadge: {
    width: moderateScale(60),
    height: moderateScale(20),
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: moderateScale(10),
  },
  scroll: { flex: 1 },
  content: { padding: Spacing.lg },
  section: { marginBottom: Spacing.lg },
  sectionLabel: {
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.sm,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: moderateScale(12),
    padding: Spacing.md,
  },
  skeletonLine: {
    height: moderateScale(18),
    width: moderateScale(100),
    backgroundColor: Colors.lightGray,
    borderRadius: moderateScale(4),
  },
  abilityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  abilityMore: { fontWeight: '600' },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  itemInfo: { flex: 1 },
  itemSprite: { width: moderateScale(36), height: moderateScale(36) },
  actionLabel: { fontWeight: '600' },
  emptyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  moveRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.xs,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border ?? '#E5E5E5',
  },
  moveRowLast: { borderBottomWidth: 0 },
  editMovesBtn: {
    marginTop: Spacing.sm,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    borderWidth: 1,
    borderRadius: moderateScale(8),
    alignSelf: 'flex-start',
  },
  capitalize: { textTransform: 'capitalize' },
  sheetContent: { padding: Spacing.lg, gap: Spacing.sm },
  sheetTitle: { marginBottom: Spacing.sm, fontWeight: '700' },
  abilityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: moderateScale(10),
  },
  abilityChipText: { fontWeight: '600' },
});

export default TeamBuilderScreen;
