import React, { useCallback, useRef } from 'react';
import { FlatList, Image, ImageSourcePropType, StyleSheet, View, ViewToken } from 'react-native';
import { Colors, Spacing } from '@commons';
import { getScreenWidth, hp, moderateScale, wp } from '@utils/responsive';
import { AppButton, AppText, ScreenContainer } from '@presentation/components';
import { userImages } from '@assets/images';
import en from '@locales/en.json';

interface OnboardingItem {
  id: string;
  title: string;
  description: string;
  buttonText: string;
  image: ImageSourcePropType;
}

const DATA: OnboardingItem[] = [
  {
    id: '1',
    title: en.onboarding_title_1,
    description: en.onboarding_desc_1,
    buttonText: en.onboarding_button_continue,
    image: userImages.user1,
  },
  {
    id: '2',
    title: en.onboarding_title_2,
    description: en.onboarding_desc_2,
    buttonText: en.onboarding_button_start,
    image: userImages.user2,
  },
];

interface OnboardingScreenProps {
  onFinish: () => void;
}

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onFinish }) => {
  const flatListRef = useRef<FlatList<OnboardingItem>>(null);
  const currentIndexRef = useRef(0);

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index != null) {
        currentIndexRef.current = viewableItems[0].index;
      }
    },
    [],
  );

  const viewabilityConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const handleNext = useCallback(() => {
    const nextIndex = currentIndexRef.current + 1;
    if (nextIndex < DATA.length) {
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    } else {
      onFinish();
    }
  }, [onFinish]);

  const renderItem = useCallback(
    ({ item, index }: { item: OnboardingItem; index: number }) => (
      <View style={styles.slide}>
        <View style={styles.imageContainer}>
          <Image source={item.image} style={styles.slideImage} resizeMode="contain" />
        </View>

        <View style={styles.content}>
          <AppText variant="h2" align="center" style={styles.title}>
            {item.title}
          </AppText>

          <AppText
            variant="bodySmall"
            color={Colors.textSecondary}
            align="center"
            style={styles.description}
          >
            {item.description}
          </AppText>

          <View style={styles.pagination}>
            {DATA.map((_, i) => (
              <View
                key={i}
                style={[styles.dot, i === index ? styles.dotActive : styles.dotInactive]}
              />
            ))}
          </View>

          <AppButton title={item.buttonText} onPress={handleNext} variant="primary" size="lg" />
        </View>
      </View>
    ),
    [handleNext],
  );

  const keyExtractor = useCallback((item: OnboardingItem) => item.id, []);

  return (
    <ScreenContainer backgroundColor={Colors.white} statusBarStyle="dark-content">
      <FlatList
        ref={flatListRef}
        data={DATA}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        scrollEventThrottle={16}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  slide: {
    width: getScreenWidth(),
    flex: 1,
    paddingHorizontal: Spacing.lg,
    justifyContent: 'space-between',
  },
  imageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 0,
  },
  slideImage: {
    width: wp(260),
    height: hp(300),
    maxHeight: wp(260),
  },
  content: {
    flexShrink: 0,
    alignItems: 'center',
    paddingBottom: Spacing.xl,
  },
  title: {
    marginBottom: Spacing.sm,
  },
  description: {
    marginBottom: Spacing.lg,
    paddingHorizontal: Spacing.md,
  },
  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xl,
    gap: Spacing.sm,
  },
  dot: {
    height: moderateScale(4),
    borderRadius: moderateScale(2),
  },
  dotActive: {
    width: moderateScale(24),
    backgroundColor: Colors.primary,
  },
  dotInactive: {
    width: moderateScale(12),
    backgroundColor: Colors.lightGray,
  },
});

export default OnboardingScreen;
