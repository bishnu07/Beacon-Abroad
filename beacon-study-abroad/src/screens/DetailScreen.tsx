import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { GradientTile } from '../components/GradientTile';
import { BottomNav, BOTTOM_NAV_HEIGHT } from '../components/BottomNav';
import { CourseDetailRow } from '../components/CourseCards';
import { PrimaryButton, SecondaryButton } from '../components/Buttons';
import { CheckIcon, ChevronLeftIcon, HeartIcon, ScholarshipIcon, SmallSparkleIcon, StarIcon } from '../icons';
import { useAppTheme } from '../theme/ThemeContext';
import { useAppState } from '../state/AppStateContext';
import { RootStackParamList } from '../navigation/types';
import { universityById } from '../data/universities';
import { courses } from '../data/courses';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type DetailRoute = RouteProp<RootStackParamList, 'Detail'>;

export function DetailScreen() {
  const { tokens } = useAppTheme();
  const { isSaved, toggleSave } = useAppState();
  const navigation = useNavigation<Nav>();
  const route = useRoute<DetailRoute>();
  const insets = useSafeAreaInsets();

  const uni = universityById(route.params.id);
  const uniCourses = useMemo(() => courses.filter((c) => c.uniId === route.params.id), [route.params.id]);

  if (!uni) {
    return (
      <View style={[styles.notFound, { backgroundColor: tokens.bg }]}>
        <Text style={{ color: tokens.onSurface }}>University not found.</Text>
        <PrimaryButton label="Back to Explore" onPress={() => navigation.navigate('Explore')} />
      </View>
    );
  }

  const saved = isSaved(uni.id);

  return (
    <View style={{ flex: 1, backgroundColor: tokens.bg }}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: BOTTOM_NAV_HEIGHT + 24 }}>
        <GradientTile colors={uni.gradient} style={[styles.hero, { paddingTop: insets.top + 14 }]}>
          <View style={styles.heroTopRow}>
            <Pressable onPress={() => navigation.navigate('Explore')} style={styles.heroBtn}>
              <ChevronLeftIcon size={19} color="#fff" />
            </Pressable>
            <Pressable onPress={() => toggleSave(uni.id)} style={styles.heroBtn}>
              <HeartIcon size={18} color="#fff" filled={saved} />
            </Pressable>
          </View>
          <View style={styles.heroBadges}>
            <View style={styles.matchPill}>
              <Text style={styles.matchPillText}>{uni.match}% match</Text>
            </View>
            <View style={styles.ratingPill}>
              <StarIcon size={12} color="#f0b440" />
              <Text style={styles.ratingPillText}>{uni.rating}</Text>
            </View>
          </View>
          <Text style={styles.heroName}>{uni.name}</Text>
          <Text style={styles.heroCity}>
            {uni.city}, {uni.country}
          </Text>
        </GradientTile>

        <View style={styles.body}>
          <Text style={[styles.sectionTitle, { color: tokens.onSurface }]}>Overview</Text>
          <Text style={[styles.blurb, { color: tokens.onSurface2 }]}>{uni.blurb}</Text>

          <View style={[styles.whyCard, { backgroundColor: tokens.primaryContainer }]}>
            <View style={styles.whyHeaderRow}>
              <SmallSparkleIcon size={16} color={tokens.primary} />
              <Text style={[styles.whyTitle, { color: tokens.onPrimaryContainer }]}>Why this matches you</Text>
            </View>
            <Text style={[styles.whyText, { color: tokens.onPrimaryContainer }]}>{uni.why}</Text>
          </View>

          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: tokens.surface, borderColor: tokens.outline2 }]}>
              <Text style={[styles.statLabel, { color: tokens.onSurface3 }]}>Tuition</Text>
              <Text style={[styles.statValue, { color: tokens.onSurface }]}>{uni.tuition}</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: tokens.surface, borderColor: tokens.outline2 }]}>
              <Text style={[styles.statLabel, { color: tokens.onSurface3 }]}>Rating</Text>
              <Text style={[styles.statValue, { color: tokens.onSurface }]}>{uni.rating} / 5</Text>
            </View>
          </View>

          {uni.scholarship ? (
            <View style={[styles.scholBanner, { backgroundColor: tokens.accentContainer }]}>
              <ScholarshipIcon size={20} color={tokens.accent} />
              <Text style={[styles.scholBannerText, { color: tokens.onAccentContainer }]}>Scholarship opportunities available</Text>
            </View>
          ) : null}

          {uniCourses.length > 0 ? (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: tokens.onSurface }]}>Courses</Text>
              <View style={{ gap: 10 }}>
                {uniCourses.map((c) => (
                  <CourseDetailRow key={c.id} course={c} />
                ))}
              </View>
            </View>
          ) : null}

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: tokens.onSurface }]}>Admission requirements</Text>
            <View style={{ gap: 9 }}>
              {uni.requirements.map((r) => (
                <View key={r} style={styles.reqRow}>
                  <View style={[styles.reqCheck, { backgroundColor: tokens.accentContainer }]}>
                    <CheckIcon size={11} color={tokens.accent} />
                  </View>
                  <Text style={[styles.reqText, { color: tokens.onSurface2 }]}>{r}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.actionsRow}>
            <SecondaryButton
              label={saved ? 'Saved' : 'Save'}
              onPress={() => toggleSave(uni.id)}
              icon={<HeartIcon size={16} color={tokens.onSurface} filled={saved} />}
              style={styles.actionHalf}
            />
            <PrimaryButton label="Compare courses" onPress={() => navigation.navigate('Compare')} style={styles.actionHalf} />
          </View>
        </View>
      </ScrollView>
      <BottomNav active="explore" />
    </View>
  );
}

const styles = StyleSheet.create({
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  hero: { paddingHorizontal: 22, paddingBottom: 26, minHeight: 236, justifyContent: 'flex-end' },
  heroTopRow: { flexDirection: 'row', justifyContent: 'space-between', position: 'absolute', top: 14, left: 22, right: 22 },
  heroBtn: { width: 38, height: 38, borderRadius: 13, backgroundColor: 'rgba(255,255,255,.22)', alignItems: 'center', justifyContent: 'center' },
  heroBadges: { flexDirection: 'row', gap: 9, marginBottom: 12 },
  matchPill: { backgroundColor: 'rgba(255,255,255,.92)', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 999 },
  matchPillText: { color: '#0b3b35', fontSize: 12, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800' },
  ratingPill: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(255,255,255,.92)', paddingVertical: 6, paddingHorizontal: 11, borderRadius: 999 },
  ratingPillText: { color: '#28204e', fontSize: 12, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800' },
  heroName: { color: '#fff', fontSize: 25, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', letterSpacing: -0.4 },
  heroCity: { color: 'rgba(255,255,255,.85)', fontSize: 13.5, fontFamily: 'PlusJakartaSans_600SemiBold', fontWeight: '600', marginTop: 4 },
  body: { padding: 22 },
  sectionTitle: { fontSize: 17, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', marginBottom: 10, letterSpacing: -0.3 },
  blurb: { fontSize: 14, lineHeight: 21, marginBottom: 20 },
  whyCard: { borderRadius: 17, padding: 16, marginBottom: 20 },
  whyHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  whyTitle: { fontSize: 14, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800' },
  whyText: { fontSize: 13.5, lineHeight: 20 },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  statCard: { flex: 1, padding: 15, borderRadius: 15, borderWidth: 1.5 },
  statLabel: { fontSize: 11.5, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700', marginBottom: 5 },
  statValue: { fontSize: 16.5, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800' },
  scholBanner: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 15, borderRadius: 15, marginBottom: 22 },
  scholBannerText: { fontSize: 13.5, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700', flex: 1 },
  section: { marginBottom: 22 },
  reqRow: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  reqCheck: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  reqText: { fontSize: 13.5, flex: 1 },
  actionsRow: { flexDirection: 'row', gap: 12, marginTop: 6 },
  actionHalf: { flex: 1 },
});
