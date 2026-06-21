import React from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, {
  Extrapolation,
  FadeInDown,
  FadeInUp,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { CompareIcon, CourseIcon, SparkleIcon } from '../icons';
import { PrimaryButton, SecondaryButton } from '../components/Buttons';
import { useAppTheme } from '../theme/ThemeContext';
import { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function LandingScreen() {
  const { tokens } = useAppTheme();
  const navigation = useNavigation<Nav>();
  const insets = useSafeAreaInsets();
  const { height: viewportHeight } = useWindowDimensions();

  const scrollY = useSharedValue(0);
  const ctasY = useSharedValue(0);
  const featuresY = useSharedValue(0);

  const onScroll = useAnimatedScrollHandler((e) => {
    scrollY.value = e.contentOffset.y;
  });

  const features = [
    {
      key: 'compare',
      title: 'Compare universities',
      sub: 'See tuition, rankings and fit side by side.',
      bg: tokens.primaryContainer,
      icon: <CompareIcon size={22} color={tokens.onPrimaryContainer} />,
    },
    {
      key: 'course',
      title: 'Discover courses',
      sub: 'Browse programmes tailored to your goals.',
      bg: tokens.accentContainer,
      icon: <CourseIcon size={22} color={tokens.onAccentContainer} />,
    },
    {
      key: 'ai',
      title: 'AI recommendations',
      sub: 'Get matched and guided by Aria, 24/7.',
      bg: tokens.amberContainer,
      icon: <SparkleIcon size={22} color={tokens.amber} />,
    },
  ];

  // Cinematic hero: parallax drift + bounce-zoom on overscroll as the user scrolls.
  const heroStyle = useAnimatedStyle(() => {
    const translateY = interpolate(scrollY.value, [-200, 0, 320], [-90, 0, 130], Extrapolation.CLAMP);
    const scale = interpolate(scrollY.value, [-200, 0], [1.28, 1], Extrapolation.CLAMP);
    return { transform: [{ translateY }, { scale }] };
  });

  // Decorative blobs drift at different speeds/directions for depth.
  const blobAStyle = useAnimatedStyle(() => {
    const translateY = interpolate(scrollY.value, [-200, 0, 320], [-60, 0, 220], Extrapolation.CLAMP);
    const rotate = interpolate(scrollY.value, [0, 320], [0, 24], Extrapolation.CLAMP);
    return { transform: [{ translateY }, { rotate: `${rotate}deg` }] };
  });
  const blobBStyle = useAnimatedStyle(() => {
    const translateY = interpolate(scrollY.value, [-200, 0, 320], [-30, 0, 140], Extrapolation.CLAMP);
    const rotate = interpolate(scrollY.value, [0, 320], [0, -18], Extrapolation.CLAMP);
    return { transform: [{ translateY }, { rotate: `${rotate}deg` }] };
  });

  // Hero copy sinks + fades slightly faster than the gradient behind it (parallax layering).
  const heroCopyStyle = useAnimatedStyle(() => {
    const translateY = interpolate(scrollY.value, [0, 220], [0, 36], Extrapolation.CLAMP);
    const opacity = interpolate(scrollY.value, [0, 220], [1, 0.4], Extrapolation.CLAMP);
    return { transform: [{ translateY }], opacity };
  });

  const ctasStyle = useAnimatedStyle(() => {
    const start = ctasY.value - viewportHeight * 0.85;
    const end = ctasY.value - viewportHeight * 0.55;
    const progress = interpolate(scrollY.value, [start, end], [0, 1], Extrapolation.CLAMP);
    return {
      opacity: progress,
      transform: [
        { translateY: interpolate(progress, [0, 1], [44, 0]) },
        { scale: interpolate(progress, [0, 1], [0.95, 1]) },
      ],
    };
  });

  return (
    <View style={{ flex: 1, backgroundColor: tokens.bg }}>
      <StatusBar style="light" />
      <Animated.ScrollView
        bounces
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
      >
        <View style={styles.heroClip}>
          <Animated.View style={heroStyle}>
            <LinearGradient
              colors={['#5b52f0', '#4f46e5', '#3d31bd']}
              style={[styles.hero, { paddingTop: insets.top + 30 }]}
            >
              <Animated.View style={[styles.blobA, blobAStyle]} />
              <Animated.View style={[styles.blobB, blobBStyle]} />

              <Animated.View style={heroCopyStyle}>
                <Animated.View entering={FadeInDown.duration(450)} style={styles.heroTopRow}>
                  <View style={styles.brandRow}>
                    <View style={styles.brandIcon}>
                      <SparkleIcon size={16} color="#fff" />
                    </View>
                    <Text style={styles.brandText}>Beacon</Text>
                  </View>
                  <Pressable onPress={() => navigation.navigate('Login')} style={styles.loginPill}>
                    <Text style={styles.loginPillText}>Log in</Text>
                  </Pressable>
                </Animated.View>

                <Animated.View entering={FadeInDown.delay(80).duration(450)} style={styles.badge}>
                  <View style={styles.badgeDot} />
                  <Text style={styles.badgeText}>Powered by AI matching</Text>
                </Animated.View>

                <Animated.Text entering={FadeInDown.delay(150).duration(550)} style={styles.headline}>
                  Find your ideal university abroad with AI
                </Animated.Text>
                <Animated.Text entering={FadeInDown.delay(230).duration(550)} style={styles.heroSub}>
                  Tell us your goals once. Beacon matches you to the right universities, courses and scholarships
                  worldwide.
                </Animated.Text>
              </Animated.View>
            </LinearGradient>
          </Animated.View>
        </View>

        <Animated.View
          onLayout={(e) => {
            ctasY.value = e.nativeEvent.layout.y;
          }}
          style={[styles.ctas, ctasStyle]}
        >
          <PrimaryButton label="Get started" withArrow onPress={() => navigation.navigate('Login')} />
          <View style={styles.ctaRow}>
            <SecondaryButton label="Explore universities" onPress={() => navigation.navigate('Explore')} style={styles.ctaHalf} />
            <SecondaryButton label="AI counselor" onPress={() => navigation.navigate('Aria')} style={styles.ctaHalf} />
          </View>
        </Animated.View>

        <View
          style={styles.features}
          onLayout={(e) => {
            featuresY.value = e.nativeEvent.layout.y;
          }}
        >
          <Text style={[styles.featuresLabel, { color: tokens.onSurface3 }]}>WHY BEACON</Text>
          <View style={{ gap: 12 }}>
            {features.map((f, i) => (
              <FeatureCard
                key={f.key}
                feature={f}
                index={i}
                scrollY={scrollY}
                featuresY={featuresY}
                viewportHeight={viewportHeight}
                tokens={tokens}
              />
            ))}
          </View>
        </View>
      </Animated.ScrollView>
    </View>
  );
}

function FeatureCard({ feature, index, scrollY, featuresY, viewportHeight, tokens }: any) {
  const cardStyle = useAnimatedStyle(() => {
    const offset = index * 64;
    const start = featuresY.value - viewportHeight * 0.82 + offset;
    const end = featuresY.value - viewportHeight * 0.48 + offset;
    const progress = interpolate(scrollY.value, [start, end], [0, 1], Extrapolation.CLAMP);
    return {
      opacity: progress,
      transform: [
        { translateY: interpolate(progress, [0, 1], [56, 0]) },
        { scale: interpolate(progress, [0, 1], [0.9, 1]) },
        { perspective: 800 },
        { rotateX: `${interpolate(progress, [0, 1], [10, 0])}deg` },
      ],
    };
  });

  return (
    <Animated.View
      style={[
        styles.featureCard,
        cardStyle,
        { backgroundColor: tokens.surface, borderColor: tokens.outline2, shadowColor: tokens.shadowColor },
      ]}
    >
      <View style={[styles.featureIcon, { backgroundColor: feature.bg }]}>{feature.icon}</View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={[styles.featureTitle, { color: tokens.onSurface }]}>{feature.title}</Text>
        <Text style={[styles.featureSub, { color: tokens.onSurface2 }]}>{feature.sub}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  heroClip: { overflow: 'hidden', borderBottomLeftRadius: 34, borderBottomRightRadius: 34 },
  hero: { paddingHorizontal: 26, paddingBottom: 38, overflow: 'hidden' },
  blobA: {
    position: 'absolute',
    top: -40,
    right: -30,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,.10)',
  },
  blobB: {
    position: 'absolute',
    bottom: -50,
    left: -40,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,.07)',
  },
  heroTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 30 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  brandIcon: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: 'rgba(255,255,255,.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: { color: '#fff', fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700', fontSize: 17 },
  loginPill: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,.35)',
    backgroundColor: 'rgba(255,255,255,.12)',
  },
  loginPillText: { color: '#fff', fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700', fontSize: 13 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,.22)',
    marginBottom: 16,
  },
  badgeDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#5fe3cf' },
  badgeText: { color: '#fff', fontSize: 12, fontFamily: 'PlusJakartaSans_600SemiBold', fontWeight: '600' },
  headline: { color: '#fff', fontSize: 32, lineHeight: 37, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', letterSpacing: -0.6 },
  heroSub: { color: 'rgba(255,255,255,.8)', fontSize: 15, lineHeight: 22.5, marginTop: 14, maxWidth: 300 },
  ctas: { paddingHorizontal: 26, paddingTop: 24, paddingBottom: 6, gap: 12 },
  ctaRow: { flexDirection: 'row', gap: 12 },
  ctaHalf: { flex: 1 },
  features: { padding: 22, paddingTop: 22, paddingBottom: 40 },
  featuresLabel: { fontSize: 13, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 14 },
  featureCard: { flexDirection: 'row', gap: 14, alignItems: 'center', padding: 16, borderRadius: 20, borderWidth: 1 },
  featureIcon: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  featureTitle: { fontSize: 15.5, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700' },
  featureSub: { fontSize: 13, marginTop: 2, lineHeight: 18 },
});
