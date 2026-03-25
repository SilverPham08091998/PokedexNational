// PokemonDetail — Evolution Chain Section
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Spacing } from '@commons';
import { AppText } from '@presentation/components';
import type { EvolutionStage } from '@domain/entities/Pokemon';
import en from '@locales/en.json';
import EvolutionStageItem from './EvolutionStageItem';
import LevelConnector from './LevelConnector';

interface EvolutionSectionProps {
  evolutions: EvolutionStage[];
  accentColor: string;
  accentLight: string;
  onPokemonPress: (id: number) => void;
}

const EvolutionSection: React.FC<EvolutionSectionProps> = ({
  evolutions,
  accentColor,
  accentLight: _accentLight,
  onPokemonPress,
}) => {
  if (evolutions.length <= 1) return null;

  return (
    <Animated.View entering={FadeInUp.delay(700).duration(400)}>
      <AppText variant="h3" style={[styles.sectionTitle, { color: accentColor }]}>
        {en.pokemon_evolutions}
      </AppText>
      <View style={styles.chain}>
        {evolutions.map((stage, i) => (
          <React.Fragment key={stage.id}>
            {i > 0 && <LevelConnector level={stage.minLevel} accentColor={accentColor} />}
            <EvolutionStageItem stage={stage} onPress={onPokemonPress} />
          </React.Fragment>
        ))}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  sectionTitle: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.md,
    fontWeight: '700',
  },
  chain: {
    gap: 0,
  },
});

export default React.memo(EvolutionSection);
