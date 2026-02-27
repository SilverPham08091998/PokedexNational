// Navigation - Type Definitions
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CompositeScreenProps } from '@react-navigation/native';
import { ScreenName } from './screenName';

// ─── Param Lists ──────────────────────────────────────────────
export type RootStackParamList = {
  [ScreenName.Auth]: undefined;
  [ScreenName.Main]: undefined;
};

export type AuthStackParamList = {
  [ScreenName.Welcome]: undefined;
  [ScreenName.SignIn]: undefined;
  [ScreenName.LoginEmail]: undefined;
  [ScreenName.LoginSuccess]: undefined;
  [ScreenName.SignUp]: undefined;
  [ScreenName.SignUpEmail]: undefined;
  [ScreenName.SignUpPassword]: { email: string };
  [ScreenName.SignUpName]: { email: string; password: string };
  [ScreenName.SignUpSuccess]: undefined;
  [ScreenName.ForgotPassword]: undefined;
  [ScreenName.ForgotPasswordOTP]: { email: string };
};

export type MainTabParamList = {
  [ScreenName.Home]: undefined;
  [ScreenName.Region]: undefined;
  [ScreenName.Favorites]: undefined;
  [ScreenName.Profile]: undefined;
};

export type HomeStackParamList = {
  [ScreenName.HomeMain]: undefined;
  [ScreenName.HomePokemonDetail]: { pokemonId: number };
};

export type RegionStackParamList = {
  [ScreenName.RegionMain]: undefined;
  [ScreenName.RegionPokemon]: { regionId: number; regionName: string };
  [ScreenName.RegionPokemonDetail]: { pokemonId: number };
};

export type FavoritesStackParamList = {
  [ScreenName.FavoritesMain]: undefined;
  [ScreenName.FavoritesPokemonDetail]: { pokemonId: number };
};

export type ProfileStackParamList = {
  [ScreenName.ProfileMain]: undefined;
  [ScreenName.ChangeName]: undefined;
  [ScreenName.ChangePassword]: undefined;
  [ScreenName.ChangePasswordNew]: { currentPassword: string };
  [ScreenName.ConfirmEmail]: undefined;
  [ScreenName.ConfirmEmailOTP]: { email: string };
};

// ─── Screen Props ─────────────────────────────────────────────
// Root
export type RootScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;

// Auth — nested inside Root
export type AuthScreenProps<T extends keyof AuthStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<AuthStackParamList, T>,
  NativeStackScreenProps<RootStackParamList>
>;

// Main tabs — nested inside Root
export type MainTabScreenProps<T extends keyof MainTabParamList> = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, T>,
  NativeStackScreenProps<RootStackParamList>
>;

// Home stack — nested inside Main tab
export type HomeStackScreenProps<T extends keyof HomeStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<HomeStackParamList, T>,
  CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList>,
    NativeStackScreenProps<RootStackParamList>
  >
>;

// Region stack — nested inside Main tab
export type RegionStackScreenProps<T extends keyof RegionStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<RegionStackParamList, T>,
  CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList>,
    NativeStackScreenProps<RootStackParamList>
  >
>;

// Favorites stack — nested inside Main tab
export type FavoritesStackScreenProps<T extends keyof FavoritesStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<FavoritesStackParamList, T>,
    CompositeScreenProps<
      BottomTabScreenProps<MainTabParamList>,
      NativeStackScreenProps<RootStackParamList>
    >
  >;

// Profile stack — nested inside Main tab
export type ProfileStackScreenProps<T extends keyof ProfileStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<ProfileStackParamList, T>,
  CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList>,
    NativeStackScreenProps<RootStackParamList>
  >
>;
