// Presentation - Search Screen
import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing } from '@commons';
import { ScreenContainer } from '@presentation/components';
import { MainTabScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';

type SearchScreenProps = MainTabScreenProps<ScreenName.Search>;

const SearchScreen: React.FC<SearchScreenProps> = () => {
  return (
    <ScreenContainer contentStyle={styles.content}>
      <Text style={styles.title}>Search</Text>
      <Text style={styles.subtitle}>Search for Pokémon</Text>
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

export default SearchScreen;
