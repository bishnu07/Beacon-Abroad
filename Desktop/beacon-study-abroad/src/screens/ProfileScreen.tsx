import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { EditIcon, LogoutIcon } from '../icons';
import { BottomNav, BOTTOM_NAV_HEIGHT } from '../components/BottomNav';
import { SavedUniRow } from '../components/UniversityCards';
import { SavedCourseRow } from '../components/CourseCards';
import { useAppTheme } from '../theme/ThemeContext';
import { useAppState } from '../state/AppStateContext';
import { RootStackParamList } from '../navigation/types';
import { universities } from '../data/universities';
import { courses } from '../data/courses';
import { budgets, careers, destinations, locations } from '../data/onboarding';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function ProfileScreen() {
  const { tokens } = useAppTheme();
  const { profile, saved, isSaved, resetSession } = useAppState();
  const navigation = useNavigation<Nav>();
  const insets = useSafeAreaInsets();

  const savedUnis = useMemo(() => universities.filter((u) => isSaved(u.id)), [saved]);
  const savedCourses = useMemo(() => courses.filter((c) => isSaved(c.uniId)), [saved]);

  const profileRows = useMemo(() => {
    const levelLabel = { undergraduate: 'Undergraduate', masters: 'Masters', phd: 'PhD', diploma: 'Diploma' }[profile.level];
    const interestLabels = profile.interests.map((id) => careers.find((c) => c.id === id)?.label ?? id).join(', ');
    const destLabel = destinations.find((d) => d.id === profile.destination)?.label ?? profile.destination;
    const budgetLabel = (budgets.find((b) => b.id === profile.budget)?.label ?? profile.budget) + (profile.scholarship ? ' · Scholarship' : '');
    const locationLabel = locations.find((l) => l.id === profile.location)?.label ?? profile.location;
    return [
      { label: 'Study level', value: levelLabel },
      { label: 'Interests', value: interestLabels || 'None selected' },
      { label: 'Destination', value: destLabel },
      { label: 'Budget', value: budgetLabel },
      { label: 'City type', value: locationLabel },
      { label: 'GPA', value: profile.gpa.toFixed(1) },
      { label: 'English test', value: profile.english },
    ];
  }, [profile]);

  const logout = () => {
    resetSession();
    navigation.navigate('Landing');
  };

  return (
    <View style={{ flex: 1, backgroundColor: tokens.bg }}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 18, paddingBottom: BOTTOM_NAV_HEIGHT + 24 }]} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View style={[styles.avatar, { backgroundColor: tokens.primary }]}>
            <Text style={styles.avatarText}>AK</Text>
          </View>
          <View>
            <Text style={[styles.name, { color: tokens.onSurface }]}>Aman Khanna</Text>
            <Text style={[styles.email, { color: tokens.onSurface2 }]}>aman.k@email.com</Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={[styles.sectionTitle, { color: tokens.onSurface }]}>Preferences</Text>
            <Pressable onPress={() => navigation.navigate('Onboarding')} style={[styles.editBtn, { backgroundColor: tokens.surfaceVariant }]}>
              <EditIcon size={13} color={tokens.onSurface2} />
              <Text style={[styles.editBtnText, { color: tokens.onSurface2 }]}>Edit</Text>
            </Pressable>
          </View>
          <View style={[styles.card, { backgroundColor: tokens.surface, borderColor: tokens.outline2 }]}>
            {profileRows.map((row, i) => (
              <View key={row.label} style={[styles.prefRow, i < profileRows.length - 1 && { borderBottomWidth: 1, borderBottomColor: tokens.outline2 }]}>
                <Text style={[styles.prefLabel, { color: tokens.onSurface2 }]}>{row.label}</Text>
                <Text style={[styles.prefValue, { color: tokens.onSurface }]}>{row.value}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: tokens.onSurface, marginBottom: 13 }]}>Saved universities</Text>
          {savedUnis.length > 0 ? (
            <View style={{ gap: 11 }}>
              {savedUnis.map((u) => (
                <SavedUniRow key={u.id} uni={u} showRemove />
              ))}
            </View>
          ) : (
            <View style={[styles.emptyBox, { borderColor: tokens.outline }]}>
              <Text style={[styles.emptyText, { color: tokens.onSurface3 }]}>No saved universities yet.</Text>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: tokens.onSurface, marginBottom: 13 }]}>Saved courses</Text>
          {savedCourses.length > 0 ? (
            <View style={{ gap: 11 }}>
              {savedCourses.map((c) => (
                <SavedCourseRow key={c.id} course={c} />
              ))}
            </View>
          ) : (
            <View style={[styles.emptyBox, { borderColor: tokens.outline }]}>
              <Text style={[styles.emptyText, { color: tokens.onSurface3 }]}>No saved courses yet.</Text>
            </View>
          )}
        </View>

        <Pressable onPress={logout} style={[styles.logoutBtn, { borderColor: tokens.outline, backgroundColor: tokens.surface }]}>
          <LogoutIcon size={17} color={tokens.onSurface2} />
          <Text style={[styles.logoutText, { color: tokens.onSurface2 }]}>Log out</Text>
        </Pressable>
      </ScrollView>
      <BottomNav active="profile" />
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 26 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 28 },
  avatar: { width: 58, height: 58, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', fontSize: 17 },
  name: { fontSize: 18.5, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800' },
  email: { fontSize: 13, marginTop: 3 },
  section: { marginBottom: 26 },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 13 },
  sectionTitle: { fontSize: 17, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', letterSpacing: -0.3 },
  editBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 7, paddingHorizontal: 12, borderRadius: 999 },
  editBtnText: { fontSize: 12, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700' },
  card: { borderRadius: 17, borderWidth: 1.5, paddingHorizontal: 16 },
  prefRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 13 },
  prefLabel: { fontSize: 13, fontFamily: 'PlusJakartaSans_600SemiBold', fontWeight: '600' },
  prefValue: { fontSize: 13, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700', flexShrink: 1, textAlign: 'right', marginLeft: 12 },
  emptyBox: { padding: 24, borderRadius: 16, borderWidth: 1.5, borderStyle: 'dashed', alignItems: 'center' },
  emptyText: { fontSize: 13, textAlign: 'center' },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, paddingVertical: 15, borderRadius: 16, borderWidth: 1.5, marginTop: 4 },
  logoutText: { fontSize: 14.5, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700' },
});
