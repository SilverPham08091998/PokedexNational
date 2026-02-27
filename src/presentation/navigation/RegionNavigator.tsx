// Navigation - Region Stack Navigator (Region list → Pokémon grid → Detail)
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RegionStackParamList } from './types';
import { ScreenName } from './screenName';
import { RegionScreen, RegionPokemonScreen } from '@presentation/screens/region';
import { PokemonDetailScreen } from '@presentation/screens/shared';

const Stack = createNativeStackNavigator<RegionStackParamList>();

const RegionNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={ScreenName.RegionMain} component={RegionScreen} />
      <Stack.Screen name={ScreenName.RegionPokemon} component={RegionPokemonScreen} />
      <Stack.Screen name={ScreenName.RegionPokemonDetail} component={PokemonDetailScreen} />
    </Stack.Navigator>
  );
};

export default RegionNavigator;
