// Presentation - Home Screen
import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing } from '@commons';
import { ScreenContainer } from '@presentation/components';
import { MainTabScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';

type HomeScreenProps = MainTabScreenProps<ScreenName.Home>;

const HomeScreen: React.FC<HomeScreenProps> = () => {
  return (
    <ScreenContainer contentStyle={styles.content}>
      <Text style={styles.title}>Home</Text>
      <Text style={styles.subtitle}>Welcome to PokedexNational!</Text>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  content: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  title: {
    ...Typography.h1,
    color: Colors.primary,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
});

export default HomeScreen;
