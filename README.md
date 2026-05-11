# Pokédex National

A full-featured Pokédex mobile app built with **React Native + Expo**, following Clean Architecture principles.

## Features

- **National Pokédex** — Browse all Pokémon with search & filter by type/region
- **Pokémon Detail** — Stats radar chart, moves, abilities, evolution chain, weaknesses
- **Favorites** — Save your favorite Pokémon (persisted via MMKV)
- **My Team** — Build a competitive team of up to 6 Pokémon:
  - Held item selection (mega stone / Z-crystal team constraints enforced)
  - Move selection (up to 6, from the Pokémon's own move pool)
  - EV / IV editor with hexagonal radar chart
  - Abilities display with BottomSheet
- **Biometric Auth** — Face ID / Touch ID login support
- **Offline-ready** — Redux + MMKV persistence

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native + Expo SDK 52 |
| Language | TypeScript |
| State | Redux + Redux-Saga |
| Persistence | MMKV |
| Navigation | React Navigation v6 (Stack + Bottom Tabs) |
| Animation | React Native Reanimated v3 |
| Charts | react-native-svg |
| Sheets | @gorhom/bottom-sheet v5 |
| Auth | Firebase + Expo Local Authentication |
| Data | PokéAPI |

## Architecture

```
src/
├── domain/          # Entities, Repository interfaces
├── application/     # Use cases
├── infrastructure/  # Repository implementations, storage, API
├── redux/           # State management (actions, reducers, sagas)
├── presentation/    # Screens, components, navigation
├── commons/         # Colors, spacing, type data
└── utils/           # Responsive helpers, validation
```

## Getting Started

```bash
# Install dependencies
yarn install

# Start Expo dev server
npx expo start

# Run on iOS
npx expo run:ios

# Run on Android
npx expo run:android

# Run tests
npx jest

# Run tests with coverage
npx jest --coverage
```

## Testing

- **232 tests** across 15 suites
- Coverage ≥ 90% (statements, branches, functions, lines)
- Covers: Redux reducers, actions, use cases, utils, domain entities

## Project Structure Highlights

| File | Purpose |
|------|---------|
| `src/domain/entities/TeamSlot.ts` | Team slot entity — EVs, IVs, held item, moves |
| `src/redux/pokemon/reducer.ts` | Pokemon + team state, validation logic |
| `src/presentation/screens/team-builder/` | Team Builder feature |
| `src/presentation/components/BottomSheet.tsx` | Reusable sheet wrapper |
| `docs/version-guide/` | Changelog + architecture decisions per feature |

## Version Guide

Detailed changelogs and architecture decisions are in `docs/version-guide/`.

## License

MIT
