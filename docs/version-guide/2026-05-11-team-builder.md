# Team Builder Feature — Version Guide
**Date:** 2026-05-11
**Author:** Claude + Silver
**Version:** (run `git rev-parse HEAD` after commit)

---

## 1. Tổng quan

Mỗi user có 1 team với tối đa 6 Pokémon. Mỗi slot trong team có thể cấu hình:
- 1 held item (từ danh sách GameItems của PokéAPI)
- Tối đa 6 moves (từ move pool của Pokémon đó)
- EV stats: tổng ≤ 524, mỗi stat ≤ 252
- IV stats: mỗi stat 0–31
- Ràng buộc team: chỉ 1 mega stone và 1 Z-crystal trên toàn team

## 2. Architecture

### Component Diagram
```mermaid
graph TD
    ProfileScreen --> TeamSection
    TeamSection --> TeamSlot
    TeamSlot -->|tap| TeamBuilderScreen
    TeamBuilderScreen --> AbilitySheet[Ability BottomSheet]
    TeamBuilderScreen --> ItemPickerSheet
    TeamBuilderScreen --> MoveSelectorSheet
    TeamBuilderScreen --> EVIVEditor
    EVIVEditor --> StatsRadarChart
    TeamBuilderScreen --> Redux[pokemon reducer]
    Redux -->|teamSlots| MMKV[MMKV team_slots]
```

### Sequence Diagram
```mermaid
sequenceDiagram
    participant U as User
    participant TBS as TeamBuilderScreen
    participant Redux
    participant MMKV

    U->>TBS: tap slot on ProfileScreen
    TBS->>Redux: fetchPokemonDetailRequest(pokemonId)
    TBS->>Redux: fetchItemsRequest (if items empty)
    U->>TBS: tap ABILITY (multiple abilities)
    TBS-->>U: BottomSheet with all abilities list
    U->>TBS: tap HELD ITEM
    TBS-->>U: open ItemPickerSheet (BottomSheet)
    U->>TBS: select mega stone
    TBS->>Redux: setSlotItem(slotIndex, item)
    Redux->>Redux: validate (no mega stone in other slots)
    Redux->>MMKV: persist teamSlots

    U->>TBS: tap Edit Moves
    TBS-->>U: open MoveSelectorSheet (BottomSheet)
    U->>TBS: confirm moves
    TBS->>Redux: setSlotMoves(slotIndex, moves)

    U->>TBS: edit EVs
    TBS->>Redux: setSlotEVs(slotIndex, evs)
    Redux->>Redux: validate total ≤ 524
```

## 3. Files Changed

### Created
| File | Layer | Mô tả |
|------|-------|-------|
| `src/domain/entities/TeamSlot.ts` | domain | TeamSlot, EVStats, IVStats, constants + helpers |
| `src/presentation/screens/team-builder/screens/TeamBuilderScreen.tsx` | presentation | Main screen |
| `src/presentation/screens/team-builder/components/ItemPickerSheet.tsx` | presentation | Item search + select |
| `src/presentation/screens/team-builder/components/MoveSelectorSheet.tsx` | presentation | Move multi-select |
| `src/presentation/screens/team-builder/components/EVIVEditor.tsx` | presentation | EV/IV numeric editor |
| `src/presentation/screens/team-builder/components/StatsRadarChart.tsx` | presentation | Hexagonal SVG radar chart (base stats vs EV/IV-adjusted) |
| `src/presentation/screens/team-builder/components/index.ts` | presentation | exports |
| `src/presentation/screens/team-builder/index.ts` | presentation | exports |
| `src/__tests__/redux/teamSlotReducer.test.ts` | test | 25 tests: item/moves/ev/iv validation |

### Modified
| File | Thay đổi |
|------|---------|
| `src/domain/entities/index.ts` | Export TeamSlot types |
| `src/redux/pokemon/types.ts` | Add SET_SLOT_ITEM/MOVES/EVS/IVS |
| `src/redux/pokemon/actions.ts` | Add setSlotItem/Moves/EVs/IVs action creators |
| `src/redux/pokemon/reducer.ts` | Replace teamIds→teamSlots, add 4 new cases + validation |
| `src/redux/pokemon/saga.ts` | MMKV save/load TeamSlot[] (key: team_slots) |
| `src/redux/pokemon/index.ts` | Export new action creators |
| `src/presentation/navigation/screenName.ts` | Add TeamBuilder |
| `src/presentation/navigation/types.ts` | Add TeamBuilder to ProfileStackParamList |
| `src/presentation/navigation/ProfileNavigator.tsx` | Register TeamBuilderScreen |
| `src/presentation/screens/profile/screens/ProfileScreen.tsx` | Use teamSlots, navigate to TeamBuilder |
| `src/presentation/components/BottomSheet.tsx` | Add backgroundStyle + hideHandle props |
| `src/presentation/components/PokemonQuickSheet.tsx` | Fix white bar: type color fills sheet, white card below with internal handle bar |
| `src/presentation/components/TeamSection.tsx` | Accept TeamSlot[] + pokemonBySlot |
| `src/presentation/components/TeamSlot.tsx` | Show item/move badges; spring scale animation on press |
| `src/__tests__/redux/pokemonReducer.test.ts` | Update team tests for teamSlots |
| `src/__tests__/redux/pokemonTeamReducer.test.ts` | Rewrite for teamSlots |

## 4. Các quyết định kỹ thuật

- **teamIds → teamSlots:** Thay `number[]` bằng `TeamSlot[]` trong Redux state để tránh double-storage. TeamIds có thể derive bằng `teamSlots.map(s => s.pokemonId)`.
- **Validation tại reducer:** Mega stone / Z-crystal constraints được enforce tại reducer level — không cần validate ở UI, UI chỉ cần disable button theo state.
- **EV_MAX_TOTAL = 524:** Theo yêu cầu người dùng (standard Pokémon dùng 510).
- **Moves từ pokemon.moves:** Không load thêm endpoint — dùng danh sách moves đã có trong `Pokemon.moves` (fetched qua PokéAPI khi vào detail screen).
- **MMKV key thay đổi:** `team_ids` → `team_slots`. Migration không cần thiết vì dữ liệu cũ là `number[]` không compatible với `TeamSlot[]`.
- **StatsRadarChart:** Dùng `react-native-svg` để vẽ hexagonal radar chart 6 axes. Hiển thị 2 polygon: dashed (base stats) + solid (EV/IV-adjusted). Formula: `floor(((2*base + iv + floor(ev/4)) * 50) / 100 + 5)`.
- **Items lazy load:** `fetchItemsRequest` dispatch khi `allItems.length === 0 && !isLoadingItems` — chỉ load 1 lần, sau đó cached trong Redux.
- **All sheets as BottomSheet:** Tất cả actions (item, move, ability) đều dùng wrapper `BottomSheet` component thay vì raw gorhom refs — consistent dismiss behavior + backdrop.

## 5. UI Changes (TeamBuilderScreen)

| Thay đổi | Mô tả |
|---------|-------|
| Header gradient | `LinearGradient` với `useSafeAreaInsets` để cover status bar hoàn toàn |
| Type watermark | Ảnh type icon mờ (opacity 0.12) ở góc phải header, giống HeroSection trong PokemonDetail |
| Skeleton loading | Shimmer placeholder khi pokemon detail chưa load (sprite spinner + name/badge placeholders) |
| Ability section | 1 ability → inline text; nhiều ability → hiện primary + "+N more ›", tap → BottomSheet list |
| Hidden ability label | Ability cuối cùng trong danh sách được label "· Hidden" trong BottomSheet |
| Held item → BottomSheet | Dùng `BottomSheet` wrapper thay vì raw gorhom ref |
| Moves → BottomSheet | Nút "Edit Moves" / "+ Add Moves" mở BottomSheet |
| Stats radar chart | Hiển thị trước EVIVEditor trong section EV/IV |

## 6. Test Coverage

| File | Statements | Branches | Functions | Lines |
|---|---|---|---|---|
| redux/pokemon/reducer.ts | 100% | 96.36% | 100% | 100% |
| domain/entities/* | 100% | 100% | 100% | 100% |
| **Overall** | **99.17%** | **94.68%** | **100%** | **100%** |

232 tests pass / 15 suites.

## 7. Hướng dẫn test manual

1. HomeScreen → long-press pokemon → "Add to Team"
2. Profile tab → MY TEAM section → tap slot → TeamBuilderScreen
3. **Header:** Kiểm tra gradient phủ hết status bar, type watermark ở góc phải
4. **Skeleton:** Tắt mạng → vào slot → thấy spinner + placeholder trên header
5. **Ability (1):** Chọn pokemon 1 ability → hiện inline text
6. **Ability (nhiều):** Chọn pokemon nhiều ability → hiện primary + "+N more ›" → tap → BottomSheet
7. **Held Item:** tap → BottomSheet mở, chọn mega stone → chỉ cho 1 trên team
8. **Moves:** tap Edit Moves → BottomSheet mở, check tối đa 6
9. **EV/IV:** Nhập số → radar chart cập nhật realtime, kiểm tra Total EVs counter, không cho > 524
10. **PokemonQuickSheet:** long-press bất kỳ → sheet mở đúng màu type, không có white bar

## 8. Rollback plan

- `git revert <commit-hash>`
- MMKV key `team_slots` sẽ bị xóa (không cần migration down)
- Restore `teamIds: number[]` trong reducer + saga

## 9. Checklist

- [x] Unit tests pass (232/232)
- [x] Coverage ≥ 90%
- [x] Mega stone 1-per-team enforced
- [x] Z-crystal 1-per-team enforced
- [x] EV total ≤ 524 enforced
- [x] Moves max 6 enforced
- [x] Persisted via MMKV
- [x] Header gradient covers status bar (useSafeAreaInsets)
- [x] Type watermark in header
- [x] Skeleton loading state
- [x] Abilities section (inline / BottomSheet)
- [x] All edit actions use BottomSheet
- [x] Stats radar chart (react-native-svg)
- [x] Items auto-fetch when empty
- [x] TeamSlot press animation (spring scale)
- [x] PokemonQuickSheet white bar fixed
