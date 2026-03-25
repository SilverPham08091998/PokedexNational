// Navigation - Pokemon Detail Stack Navigator
// Independent navigator that can be embedded in any tab stack.
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PokemonDetailStackParamList } from './types';
import { ScreenName } from './screenName';
import { PokemonDetailScreen } from 'src/presentation/screens/pokemon-detail';

const Stack = createNativeStackNavigator<PokemonDetailStackParamList>();

const PokemonDetailNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={ScreenName.PokemonDetailMain} component={PokemonDetailScreen} />
    </Stack.Navigator>
  );
};

export default PokemonDetailNavigator;
