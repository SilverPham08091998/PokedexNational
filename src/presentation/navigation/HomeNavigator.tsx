// Navigation - Home Stack Navigator (All Pokémon grid → Detail)
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeStackParamList } from './types';
import { ScreenName } from './screenName';
import { HomeScreen } from '@presentation/screens/home';
import { PokemonDetailScreen } from '@presentation/screens/shared';

const Stack = createNativeStackNavigator<HomeStackParamList>();

const HomeNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={ScreenName.HomeMain} component={HomeScreen} />
      <Stack.Screen name={ScreenName.HomePokemonDetail} component={PokemonDetailScreen} />
    </Stack.Navigator>
  );
};

export default HomeNavigator;
