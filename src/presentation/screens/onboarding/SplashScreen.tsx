import React, { useEffect, useRef } from 'react';
import { StyleSheet, Animated } from 'react-native';
import { Colors } from '@commons';
import { fp } from '@utils/responsive';
import { AppText, ScreenContainer } from '@presentation/components';

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(onFinish, 2500);
    return () => clearTimeout(timer);
  }, [fadeAnim, scaleAnim, onFinish]);

  return (
    <ScreenContainer
      backgroundColor="#1A1A2E"
      statusBarStyle="light-content"
      safeTop={false}
      safeBottom={false}
      contentStyle={styles.content}
    >
      <Animated.View
        style={[styles.logoContainer, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}
      >
        <AppText variant="h1" color={Colors.white} style={styles.logoText}>
          Pokédex
        </AppText>
      </Animated.View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: fp(48),
    fontWeight: 'bold',
    fontStyle: 'italic',
  },
});

export default SplashScreen;
