// Navigation - Favorites Stack Navigator (Favorites grid → Detail)
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FavoritesStackParamList } from './types';
import { ScreenName } from './screenName';
import { FavoritesScreen } from '@presentation/screens/favorites';
import { PokemonDetailScreen } from '@presentation/screens/shared';

const Stack = createNativeStackNavigator<FavoritesStackParamList>();

const FavoritesNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={ScreenName.FavoritesMain} component={FavoritesScreen} />
      <Stack.Screen name={ScreenName.FavoritesPokemonDetail} component={PokemonDetailScreen} />
    </Stack.Navigator>
  );
};

export default FavoritesNavigator;
