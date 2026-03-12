// Navigation - Auth Stack (presented as modal from MainNavigator)
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStackParamList } from './types';
import { ScreenName } from './screenName';
import {
  ForgotPasswordOTPScreen,
  ForgotPasswordScreen,
  LoginEmailScreen,
  LoginSuccessScreen,
  SignInScreen,
  SignUpEmailScreen,
  SignUpNameScreen,
  SignUpPasswordScreen,
  SignUpScreen,
  SignUpSuccessScreen,
} from '@presentation/screens/auth';

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AuthNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name={ScreenName.SignIn} component={SignInScreen} />
      <Stack.Screen name={ScreenName.LoginEmail} component={LoginEmailScreen} />
      <Stack.Screen name={ScreenName.LoginSuccess} component={LoginSuccessScreen} />
      <Stack.Screen name={ScreenName.SignUp} component={SignUpScreen} />
      <Stack.Screen name={ScreenName.SignUpEmail} component={SignUpEmailScreen} />
      <Stack.Screen name={ScreenName.SignUpPassword} component={SignUpPasswordScreen} />
      <Stack.Screen name={ScreenName.SignUpName} component={SignUpNameScreen} />
      <Stack.Screen name={ScreenName.SignUpSuccess} component={SignUpSuccessScreen} />
      <Stack.Screen name={ScreenName.ForgotPassword} component={ForgotPasswordScreen} />
      <Stack.Screen name={ScreenName.ForgotPasswordOTP} component={ForgotPasswordOTPScreen} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;
