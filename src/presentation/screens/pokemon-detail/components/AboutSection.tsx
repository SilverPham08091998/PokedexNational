// PokemonDetail — About Section Sub-component
// Shows Weight/Height cards + Category/Ability cards matching the design
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors, formatPokemonName, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { AppText } from '@presentation/components';
import en from '@locales/en.json';

interface AboutSectionProps {
  height: number;
  weight: number;
  category: string;
  ability: string;
  accentColor: string;
}

/** Single info card: icon+label header, large value below */
const InfoCard = React.memo<{
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  value: string;
}>(function InfoCard({ icon, label, value }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Ionicons name={icon} size={moderateScale(13)} color={Colors.textSecondary} />
        <AppText variant="caption" color={Colors.textSecondary} style={styles.cardLabel}>
          {label}
        </AppText>
      </View>
      <AppText variant="body" style={styles.cardValue}>
        {value}
      </AppText>
    </View>
  );
});

const AboutSection: React.FC<AboutSectionProps> = ({
  height,
  weight,
  category,
  ability,
  accentColor: _accentColor,
}) => (
  <Animated.View entering={FadeInUp.delay(350).duration(400)}>
    {/* Row 1: Weight + Height */}
    <View style={styles.row}>
      <InfoCard
        icon="scale-outline"
        label={en.pokemon_weight}
        value={`${(weight / 10).toFixed(1)} kg`}
      />
      <InfoCard
        icon="resize-outline"
        label={en.pokemon_height}
        value={`${(height / 10).toFixed(1)} m`}
      />
    </View>

    {/* Row 2: Category + Ability */}
    <View style={styles.row}>
      <InfoCard icon="pricetag-outline" label={en.pokemon_category} value={category || '—'} />
      <InfoCard
        icon="flash-outline"
        label={en.pokemon_ability}
        value={ability ? formatPokemonName(ability) : '—'}
      />
    </View>
  </Animated.View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  card: {
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: moderateScale(14),
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
    gap: moderateScale(6),
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(4),
  },
  cardLabel: {
    fontSize: moderateScale(11),
    textTransform: 'uppercase',
  },
  cardValue: {
    fontWeight: '600',
    textAlign: 'center',
    fontSize: moderateScale(16),
  },
});

export default React.memo(AboutSection);
