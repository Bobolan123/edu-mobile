import React, { useRef, useState } from 'react';
import { View, StyleSheet, FlatList, Dimensions } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { LinearGradient } from 'expo-linear-gradient';
import { OnboardingSlide } from '../components/onboarding/OnboardingSlide';
import { storage, StorageKeys } from '../utils/storage';
import { colors, spacing } from '../theme';

const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    {
      id: '1',
      title: t('onboarding.slide1Title'),
      description: t('onboarding.slide1Desc'),
    },
    {
      id: '2',
      title: t('onboarding.slide2Title'),
      description: t('onboarding.slide2Desc'),
    },
    {
      id: '3',
      title: t('onboarding.slide3Title'),
      description: t('onboarding.slide3Desc'),
    },
  ];

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    }
  };

  const handleSkip = async () => {
    await storage.setItem(StorageKeys.ONBOARDING_COMPLETED, 'true');
    router.replace('/login');
  };

  const handleGetStarted = async () => {
    await storage.setItem(StorageKeys.ONBOARDING_COMPLETED, 'true');
    router.replace('/login');
  };

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  return (
    <LinearGradient
      colors={[colors.primary.light, colors.secondary.light]}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.appTitle}>{t('onboarding.title')}</Text>
        <Text style={styles.subtitle}>{t('onboarding.subtitle')}</Text>
        {currentIndex < slides.length - 1 && (
          <Button onPress={handleSkip} mode="text" textColor={colors.text.white}>
            {t('onboarding.skip')}
          </Button>
        )}
      </View>

      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={({ item }) => (
          <OnboardingSlide title={item.title} description={item.description} />
        )}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
      />

      <View style={styles.footer}>
        <View style={styles.pagination}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                currentIndex === index && styles.activeDot,
              ]}
            />
          ))}
        </View>

        {currentIndex === slides.length - 1 ? (
          <Button
            mode="contained"
            onPress={handleGetStarted}
            style={styles.button}
            buttonColor={colors.background.paper}
            textColor={colors.primary.main}
          >
            {t('onboarding.getStarted')}
          </Button>
        ) : (
          <Button
            mode="contained"
            onPress={handleNext}
            style={styles.button}
            buttonColor={colors.background.paper}
            textColor={colors.primary.main}
          >
            Next
          </Button>
        )}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: spacing.xxl,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.text.white,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 18,
    color: colors.text.white,
    marginBottom: spacing.md,
  },
  footer: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
    alignItems: 'center',
  },
  pagination: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.background.paper + '60',
    marginHorizontal: 4,
  },
  activeDot: {
    width: 24,
    backgroundColor: colors.background.paper,
  },
  button: {
    width: width - spacing.xl * 2,
  },
});
