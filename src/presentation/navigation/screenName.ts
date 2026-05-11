// Navigation - Screen Name Enum
export enum ScreenName {
  // Onboarding
  Splash = 'Splash',
  Onboarding = 'Onboarding',

  // Auth Stack
  Welcome = 'Welcome',
  SignIn = 'SignIn',
  LoginEmail = 'LoginEmail',
  LoginSuccess = 'LoginSuccess',
  SignUp = 'SignUp',
  SignUpEmail = 'SignUpEmail',
  SignUpPassword = 'SignUpPassword',
  SignUpName = 'SignUpName',
  SignUpSuccess = 'SignUpSuccess',
  ForgotPassword = 'ForgotPassword',
  ForgotPasswordOTP = 'ForgotPasswordOTP',

  // Root Stack
  Auth = 'Auth',
  Main = 'Main',

  // Main Tabs
  Home = 'Home',
  Region = 'Region',
  Favorites = 'Favorites',
  Profile = 'Profile',

  // Home Stack (All Pokémon grid → Detail)
  HomeMain = 'HomeMain',
  HomePokemonDetail = 'HomePokemonDetail',

  // Region Stack (Region list → Pokémon grid → Detail)
  RegionMain = 'RegionMain',
  RegionPokemon = 'RegionPokemon',
  RegionPokemonDetail = 'RegionPokemonDetail',

  // Favorites Stack (Favorites grid → Detail)
  FavoritesMain = 'FavoritesMain',
  FavoritesPokemonDetail = 'FavoritesPokemonDetail',

  // Profile Stack
  ProfileMain = 'ProfileMain',
  ChangeName = 'ChangeName',
  ChangePassword = 'ChangePassword',
  ChangePasswordNew = 'ChangePasswordNew',
  ConfirmEmail = 'ConfirmEmail',
  ConfirmEmailOTP = 'ConfirmEmailOTP',
  ProfilePokemonDetail = 'ProfilePokemonDetail',
  TeamBuilder = 'TeamBuilder',

  // Pokemon Detail (independent stack, reused in multiple navigators)
  PokemonDetailMain = 'PokemonDetailMain',
}
