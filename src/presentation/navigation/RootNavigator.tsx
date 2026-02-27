// Navigation - Root Navigator
import React, { useState, useCallback } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { ScreenName } from './screenName';
import { useAppSelector } from '@lib/hooks';
import AuthNavigator from './AuthNavigator';
import MainNavigator from './MainNavigator';
import { SplashScreen, OnboardingScreen } from '@presentation/screens/onboarding';

type AppPhase = 'splash' | 'onboarding' | 'ready';

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator: React.FC = () => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const [phase, setPhase] = useState<AppPhase>('splash');

  const handleSplashFinish = useCallback(() => setPhase('onboarding'), []);
  const handleOnboardingFinish = useCallback(() => setPhase('ready'), []);

  if (phase === 'splash') {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  if (phase === 'onboarding') {
    return <OnboardingScreen onFinish={handleOnboardingFinish} />;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <Stack.Screen name={ScreenName.Main} component={MainNavigator} />
      ) : (
        <Stack.Screen name={ScreenName.Auth} component={AuthNavigator} />
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;
