// Navigation - Profile Stack Navigator (nested inside Profile tab)
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProfileStackParamList } from './types';
import { ScreenName } from './screenName';
import {
  ProfileScreen,
  ChangeNameScreen,
  ChangePasswordScreen,
  ChangePasswordNewScreen,
  ConfirmEmailScreen,
  ConfirmEmailOTPScreen,
} from '@presentation/screens/profile';
import PokemonDetailNavigator from './PokemonDetailNavigator';
import { TeamBuilderScreen } from '@presentation/screens/team-builder';

const Stack = createNativeStackNavigator<ProfileStackParamList>();

const ProfileNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name={ScreenName.ProfileMain} component={ProfileScreen} />
      <Stack.Screen name={ScreenName.ChangeName} component={ChangeNameScreen} />
      <Stack.Screen name={ScreenName.ChangePassword} component={ChangePasswordScreen} />
      <Stack.Screen name={ScreenName.ChangePasswordNew} component={ChangePasswordNewScreen} />
      <Stack.Screen name={ScreenName.ConfirmEmail} component={ConfirmEmailScreen} />
      <Stack.Screen name={ScreenName.ConfirmEmailOTP} component={ConfirmEmailOTPScreen} />
      <Stack.Screen name={ScreenName.ProfilePokemonDetail} component={PokemonDetailNavigator} />
      <Stack.Screen name={ScreenName.TeamBuilder} component={TeamBuilderScreen} />
    </Stack.Navigator>
  );
};

export default ProfileNavigator;
