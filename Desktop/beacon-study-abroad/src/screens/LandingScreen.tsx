import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { CompareIcon, CourseIcon, SparkleIcon } from '../icons';
import { PrimaryButton, SecondaryButton } from '../components/Buttons';
import { useAppTheme } from '../theme/ThemeContext';
import { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function LandingScreen() {
  const { tokens } = useAppTheme();
  const navigation = useNavigation<Nav>();
  const insets = useSafeAreaInsets();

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

  return (
    <View style={{ flex: 1, backgroundColor: tokens.bg }}>
      <StatusBar style="light" />
      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        <LinearGradient colors={['#5b52f0', '#4f46e5', '#3d31bd']} style={[styles.hero, { paddingTop: insets.top + 30 }]}>
          <View style={styles.heroTopRow}>
            <View style={styles.brandRow}>
              <View style={styles.brandIcon}>
                <SparkleIcon size={16} color="#fff" />
              </View>
              <Text style={styles.brandText}>Beacon</Text>
            </View>
            <Pressable onPress={() => navigation.navigate('Login')} style={styles.loginPill}>
              <Text style={styles.loginPillText}>Log in</Text>
            </Pressable>
          </View>
          <View style={styles.badge}>
            <View style={styles.badgeDot} />
            <Text style={styles.badgeText}>Powered by AI matching</Text>
          </View>
          <Text style={styles.headline}>Find your ideal university abroad with AI</Text>
          <Text style={styles.heroSub}>
            Tell us your goals once. Beacon matches you to the right universities, courses and scholarships worldwide.
          </Text>
        </LinearGradient>

        <View style={styles.ctas}>
          <PrimaryButton label="Get started" withArrow onPress={() => navigation.navigate('Login')} />
          <View style={styles.ctaRow}>
            <SecondaryButton label="Explore universities" onPress={() => navigation.navigate('Explore')} style={styles.ctaHalf} />
            <SecondaryButton label="AI counselor" onPress={() => navigation.navigate('Aria')} style={styles.ctaHalf} />
          </View>
        </View>

        <View style={styles.features}>
          <Text style={[styles.featuresLabel, { color: tokens.onSurface3 }]}>WHY BEACON</Text>
          <View style={{ gap: 12 }}>
            {features.map((f, i) => (
              <Animated.View
                key={f.key}
                entering={FadeInUp.delay(i * 80).duration(400)}
                style={[styles.featureCard, { backgroundColor: tokens.surface, borderColor: tokens.outline2, shadowColor: tokens.shadowColor }]}
              >
                <View style={[styles.featureIcon, { backgroundColor: f.bg }]}>{f.icon}</View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={[styles.featureTitle, { color: tokens.onSurface }]}>{f.title}</Text>
                  <Text style={[styles.featureSub, { color: tokens.onSurface2 }]}>{f.sub}</Text>
                </View>
              </Animated.View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { paddingHorizontal: 26, paddingBottom: 38, borderBottomLeftRadius: 34, borderBottomRightRadius: 34, overflow: 'hidden' },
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
