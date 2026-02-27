// Navigation - Auth Stack
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStackParamList } from './types';
import { ScreenName } from './screenName';
import {
  SignInScreen,
  LoginEmailScreen,
  LoginSuccessScreen,
  SignUpScreen,
  SignUpEmailScreen,
  SignUpPasswordScreen,
  SignUpNameScreen,
  SignUpSuccessScreen,
  ForgotPasswordScreen,
  ForgotPasswordOTPScreen,
} from '@presentation/screens/auth';
import { WelcomeScreen } from '@presentation/screens/onboarding';

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AuthNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name={ScreenName.Welcome} component={WelcomeScreen} />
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
