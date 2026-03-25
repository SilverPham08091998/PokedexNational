// PokemonDetail — Level Connector between Evolution Stages
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { AppText } from '@presentation/components';
import en from '@locales/en.json';

interface LevelConnectorProps {
  level: number | null;
  accentColor: string;
}

const LevelConnector: React.FC<LevelConnectorProps> = ({ level, accentColor }) => (
  <View style={styles.container}>
    <Ionicons name="arrow-down" size={moderateScale(18)} color={accentColor} />
    {level != null && (
      <AppText variant="caption" color={accentColor} style={styles.levelText}>
        {en.pokemon_level.replace('{level}', String(level).padStart(2, '0'))}
      </AppText>
    )}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xs,
    gap: moderateScale(4),
  },
  levelText: {
    fontSize: moderateScale(12),
    fontWeight: '700',
  },
});

export default React.memo(LevelConnector);
