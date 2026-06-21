import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { GradientTile } from './GradientTile';
import { useAppTheme } from '../theme/ThemeContext';
import { RootStackParamList } from '../navigation/types';
import { Course } from '../types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function CourseCarouselCard({ course }: { course: Course }) {
  const { tokens } = useAppTheme();
  const navigation = useNavigation<Nav>();
  return (
    <Pressable
      onPress={() => navigation.navigate('Detail', { id: course.uniId })}
      style={[styles.carouselCard, { backgroundColor: tokens.surface, borderColor: tokens.outline2, shadowColor: tokens.shadowColor }]}
    >
      <GradientTile colors={course.gradient} style={styles.carouselBanner}>
        <Text style={styles.levelTag}>{course.level}</Text>
      </GradientTile>
      <View style={styles.carouselBody}>
        <Text numberOfLines={2} style={[styles.carouselName, { color: tokens.onSurface }]}>
          {course.name}
        </Text>
        <Text style={[styles.carouselUni, { color: tokens.onSurface2 }]}>{course.uni}</Text>
        <View style={styles.carouselMetaRow}>
          <Text style={[styles.carouselMeta, { color: tokens.onSurface2 }]}>{course.duration}</Text>
          <Text style={{ color: tokens.outline }}>|</Text>
          <Text style={[styles.carouselMeta, { color: tokens.onSurface2 }]}>{course.tuition}</Text>
        </View>
      </View>
    </Pressable>
  );
}

export function CourseDetailRow({ course }: { course: Course }) {
  const { tokens } = useAppTheme();
  return (
    <View style={[styles.detailRow, { backgroundColor: tokens.surface, borderColor: tokens.outline2, shadowColor: tokens.shadowColor }]}>
      <GradientTile colors={course.gradient} style={styles.detailAvatar} />
      <View style={styles.detailBody}>
        <Text style={[styles.detailName, { color: tokens.onSurface }]}>{course.name}</Text>
        <Text style={[styles.detailMeta, { color: tokens.onSurface2 }]}>
          {course.level} · {course.duration} · {course.tuition}
        </Text>
      </View>
    </View>
  );
}

export function SavedCourseRow({ course }: { course: Course }) {
  const { tokens } = useAppTheme();
  const navigation = useNavigation<Nav>();
  return (
    <Pressable
      onPress={() => navigation.navigate('Detail', { id: course.uniId })}
      style={[styles.savedRow, { backgroundColor: tokens.surface, borderColor: tokens.outline2, shadowColor: tokens.shadowColor }]}
    >
      <GradientTile colors={course.gradient} style={styles.savedAvatar} />
      <View style={styles.detailBody}>
        <Text style={[styles.savedName, { color: tokens.onSurface }]}>{course.name}</Text>
        <Text style={[styles.detailMeta, { color: tokens.onSurface2 }]}>
          {course.uni} · {course.duration}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  carouselCard: { width: 210, borderRadius: 20, overflow: 'hidden', borderWidth: 1 },
  carouselBanner: { height: 70, justifyContent: 'flex-end', padding: 11 },
  levelTag: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: 9,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,.92)',
    color: '#28204e',
    fontSize: 10.5,
    fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800',
    letterSpacing: 0.3,
    overflow: 'hidden',
  },
  carouselBody: { padding: 14, paddingTop: 13 },
  carouselName: { fontSize: 14.5, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', lineHeight: 18 },
  carouselUni: { fontSize: 12, marginTop: 5 },
  carouselMetaRow: { flexDirection: 'row', gap: 10, marginTop: 11, alignItems: 'center' },
  carouselMeta: { fontSize: 12, fontFamily: 'PlusJakartaSans_600SemiBold', fontWeight: '600' },

  detailRow: { flexDirection: 'row', alignItems: 'center', gap: 13, padding: 14, borderRadius: 16, borderWidth: 1.5 },
  detailAvatar: { width: 46, height: 46, borderRadius: 13 },
  detailBody: { flex: 1, minWidth: 0 },
  detailName: { fontSize: 14.5, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700' },
  detailMeta: { fontSize: 12, marginTop: 3 },

  savedRow: { flexDirection: 'row', alignItems: 'center', gap: 13, padding: 13, borderRadius: 16, borderWidth: 1.5 },
  savedAvatar: { width: 44, height: 44, borderRadius: 12 },
  savedName: { fontSize: 14, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700' },
});
