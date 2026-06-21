import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SparkleIcon } from '../icons';
import { BottomNav, BOTTOM_NAV_HEIGHT } from '../components/BottomNav';
import { TopMatchCard, SavedUniRow } from '../components/UniversityCards';
import { CourseCarouselCard } from '../components/CourseCards';
import { useAppTheme } from '../theme/ThemeContext';
import { useAppState } from '../state/AppStateContext';
import { RootStackParamList } from '../navigation/types';
import { universities } from '../data/universities';
import { courses } from '../data/courses';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function HomeScreen() {
  const { tokens } = useAppTheme();
  const { saved, isSaved } = useAppState();
  const navigation = useNavigation<Nav>();
  const insets = useSafeAreaInsets();

  const topMatches = useMemo(() => [...universities].sort((a, b) => b.match - a.match).slice(0, 3), []);
  const matchCount = useMemo(() => universities.filter((u) => u.match >= 85).length, []);
  const countryCount = useMemo(() => new Set(universities.map((u) => u.country)).size, []);
  const savedUnis = useMemo(() => universities.filter((u) => isSaved(u.id)), [saved]);

  return (
    <View style={{ flex: 1, backgroundColor: tokens.bg }}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 18, paddingBottom: BOTTOM_NAV_HEIGHT + 24 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.greeting, { color: tokens.onSurface2 }]}>Welcome back,</Text>
            <Text style={[styles.name, { color: tokens.onSurface }]}>Aman</Text>
          </View>
          <Pressable onPress={() => navigation.navigate('Profile')} style={[styles.avatar, { backgroundColor: tokens.primary }]}>
            <Text style={styles.avatarText}>AK</Text>
          </Pressable>
        </View>

        <LinearGradient colors={['#5b52f0', '#4f46e5', '#3d31bd']} style={styles.banner}>
          <View style={styles.bannerBadge}>
            <SparkleIcon size={13} color="#fff" />
            <Text style={styles.bannerBadgeText}>AI matched</Text>
          </View>
          <Text style={styles.bannerTitle}>
            {matchCount} strong matches across {countryCount} countries
          </Text>
          <Text style={styles.bannerSub}>Aria has new insights based on your profile.</Text>
          <Pressable onPress={() => navigation.navigate('Aria')} style={styles.bannerBtn}>
            <Text style={styles.bannerBtnText}>Ask Aria</Text>
          </Pressable>
        </LinearGradient>

        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={[styles.sectionTitle, { color: tokens.onSurface }]}>Top matches</Text>
            <Pressable onPress={() => navigation.navigate('Explore')}>
              <Text style={[styles.seeAll, { color: tokens.primary }]}>See all</Text>
            </Pressable>
          </View>
          <View style={{ gap: 13 }}>
            {topMatches.map((u) => (
              <TopMatchCard key={u.id} uni={u} />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: tokens.onSurface, marginBottom: 13 }]}>Recommended courses</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 13 }}>
            {courses.map((c) => (
              <CourseCarouselCard key={c.id} course={c} />
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: tokens.onSurface, marginBottom: 13 }]}>Saved</Text>
          {savedUnis.length > 0 ? (
            <View style={{ gap: 11 }}>
              {savedUnis.map((u) => (
                <SavedUniRow key={u.id} uni={u} />
              ))}
            </View>
          ) : (
            <View style={[styles.emptyBox, { borderColor: tokens.outline }]}>
              <Text style={[styles.emptyText, { color: tokens.onSurface3 }]}>Save universities you like to find them here.</Text>
            </View>
          )}
        </View>
      </ScrollView>
      <BottomNav active="home" />
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 26 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 },
  greeting: { fontSize: 13.5, fontFamily: 'PlusJakartaSans_600SemiBold', fontWeight: '600' },
  name: { fontSize: 22, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', marginTop: 2, letterSpacing: -0.4 },
  avatar: { width: 46, height: 46, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', fontSize: 14 },
  banner: { borderRadius: 22, padding: 20, marginBottom: 28 },
  bannerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingVertical: 5,
    paddingHorizontal: 11,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,.16)',
    marginBottom: 13,
  },
  bannerBadgeText: { color: '#fff', fontSize: 11.5, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700' },
  bannerTitle: { color: '#fff', fontSize: 19, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', lineHeight: 25, letterSpacing: -0.3 },
  bannerSub: { color: 'rgba(255,255,255,.82)', fontSize: 13, marginTop: 8, marginBottom: 16 },
  bannerBtn: { alignSelf: 'flex-start', backgroundColor: '#fff', paddingVertical: 11, paddingHorizontal: 18, borderRadius: 13 },
  bannerBtnText: { color: '#4f46e5', fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', fontSize: 13.5 },
  section: { marginBottom: 28 },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 13 },
  sectionTitle: { fontSize: 17, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', letterSpacing: -0.3 },
  seeAll: { fontSize: 13, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700' },
  emptyBox: { padding: 24, borderRadius: 16, borderWidth: 1.5, borderStyle: 'dashed', alignItems: 'center' },
  emptyText: { fontSize: 13, textAlign: 'center' },
});
