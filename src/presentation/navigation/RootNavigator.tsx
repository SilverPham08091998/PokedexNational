// Navigation - Root Navigator
import React, { useCallback, useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { ScreenName } from './screenName';
import AuthNavigator from './AuthNavigator';
import MainNavigator from './MainNavigator';
import { OnboardingScreen, SplashScreen, WelcomeScreen } from '@presentation/screens/onboarding';
import { isWelcomeCompleted, setWelcomeCompleted } from '@infrastructure/storage';
import { useAppDispatch } from '@lib/hooks';
import { initGameData } from '@redux/gameData';

type AppPhase = 'splash' | 'onboarding' | 'welcome' | 'ready';

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator: React.FC = () => {
  const [phase, setPhase] = useState<AppPhase>('splash');
  const dispatch = useAppDispatch();

  // Dispatch game data init when app is ready
  useEffect(() => {
    if (phase === 'ready') {
      dispatch(initGameData());
    }
  }, [phase, dispatch]);

  const handleSplashFinish = useCallback(() => {
    if (isWelcomeCompleted()) {
      // User has already seen Welcome — go straight to Main
      setPhase('ready');
    } else {
      setPhase('onboarding');
    }
  }, []);

  const handleOnboardingFinish = useCallback(() => {
    setPhase('welcome');
  }, []);

  const handleWelcomeFinish = useCallback(() => {
    setWelcomeCompleted(true);
    setPhase('ready');
  }, []);

  if (phase === 'splash') {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  if (phase === 'onboarding') {
    return <OnboardingScreen onFinish={handleOnboardingFinish} />;
  }

  if (phase === 'welcome') {
    return <WelcomeScreen onSkip={handleWelcomeFinish} onAuth={handleWelcomeFinish} />;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={ScreenName.Main} component={MainNavigator} />
      <Stack.Screen
        name={ScreenName.Auth}
        component={AuthNavigator}
        options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
      />
    </Stack.Navigator>
  );
};

export default RootNavigator;
