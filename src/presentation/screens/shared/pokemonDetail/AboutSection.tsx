// PokemonDetail — About Section Sub-component
import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { AppText } from '@presentation/components';
import en from '@locales/en.json';

interface AboutSectionProps {
  height: number;
  weight: number;
  totalStats: number;
  accentColor: string;
}

const AboutSection: React.FC<AboutSectionProps> = ({ height, weight, totalStats, accentColor }) => (
  <Animated.View entering={FadeInUp.delay(350).duration(400)}>
    <AppText variant="h3" style={[styles.sectionTitle, { color: accentColor }]}>
      {en.pokemon_about}
    </AppText>
    <View style={styles.aboutRow}>
      <View style={styles.aboutItem}>
        <View style={styles.aboutIconRow}>
          <MaterialCommunityIcons
            name="ruler"
            size={moderateScale(18)}
            color={Colors.textSecondary}
          />
          <AppText variant="body" style={styles.aboutValue}>
            {(height / 10).toFixed(1)} m
          </AppText>
        </View>
        <AppText variant="caption" color={Colors.textSecondary}>
          {en.pokemon_height}
        </AppText>
      </View>
      <View style={styles.aboutDivider} />
      <View style={styles.aboutItem}>
        <View style={styles.aboutIconRow}>
          <MaterialCommunityIcons
            name="weight"
            size={moderateScale(18)}
            color={Colors.textSecondary}
          />
          <AppText variant="body" style={styles.aboutValue}>
            {(weight / 10).toFixed(1)} kg
          </AppText>
        </View>
        <AppText variant="caption" color={Colors.textSecondary}>
          {en.pokemon_weight}
        </AppText>
      </View>
      <View style={styles.aboutDivider} />
      <View style={styles.aboutItem}>
        <View style={styles.aboutIconRow}>
          <MaterialCommunityIcons
            name="star-four-points"
            size={moderateScale(18)}
            color={Colors.textSecondary}
          />
          <AppText variant="body" style={styles.aboutValue}>
            {totalStats}
          </AppText>
        </View>
        <AppText variant="caption" color={Colors.textSecondary}>
          {en.pokemon_total}
        </AppText>
      </View>
    </View>
  </Animated.View>
);

const styles = StyleSheet.create({
  sectionTitle: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.md,
    fontWeight: '700',
  },
  aboutRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.inputBackground,
    borderRadius: moderateScale(16),
    paddingVertical: Spacing.md,
  },
  aboutItem: {
    flex: 1,
    alignItems: 'center',
    gap: moderateScale(6),
  },
  aboutIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(6),
  },
  aboutValue: {
    fontWeight: '600',
  },
  aboutDivider: {
    width: 1,
    height: moderateScale(44),
    backgroundColor: Colors.border,
  },
});

export default React.memo(AboutSection);
