import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GradientTile } from '../components/GradientTile';
import { BottomNav, BOTTOM_NAV_HEIGHT } from '../components/BottomNav';
import { CloseIcon } from '../icons';
import { useAppTheme } from '../theme/ThemeContext';
import { useAppState } from '../state/AppStateContext';
import { courses, courseById } from '../data/courses';

const rowDefs: { key: 'tuition' | 'duration' | 'entry' | 'career' | 'scholarship'; label: string }[] = [
  { key: 'tuition', label: 'Tuition' },
  { key: 'duration', label: 'Duration' },
  { key: 'entry', label: 'Entry req.' },
  { key: 'career', label: 'Careers' },
  { key: 'scholarship', label: 'Funding' },
];

export function CompareScreen() {
  const { tokens } = useAppTheme();
  const { compareIds, toggleCompare } = useAppState();
  const insets = useSafeAreaInsets();

  const picked = useMemo(() => compareIds.map(courseById).filter((c): c is NonNullable<typeof c> => !!c), [compareIds]);

  return (
    <View style={{ flex: 1, backgroundColor: tokens.bg }}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 18, paddingBottom: BOTTOM_NAV_HEIGHT + 24 }]} showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, { color: tokens.onSurface }]}>Compare</Text>
        <Text style={[styles.sub, { color: tokens.onSurface2 }]}>Pick up to 3 courses to compare side by side.</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pickerRow}>
          {courses.map((c) => {
            const active = compareIds.includes(c.id);
            return (
              <Pressable
                key={c.id}
                onPress={() => toggleCompare(c.id)}
                style={[styles.pickerChip, { backgroundColor: active ? tokens.primary : tokens.surface, borderColor: active ? tokens.primary : tokens.outline }]}
              >
                <Text numberOfLines={1} style={[styles.pickerChipText, { color: active ? tokens.onPrimary : tokens.onSurface2 }]}>
                  {c.name}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {picked.length === 0 ? (
          <View style={[styles.emptyBox, { borderColor: tokens.outline }]}>
            <Text style={[styles.emptyText, { color: tokens.onSurface3 }]}>Select courses above to start comparing.</Text>
          </View>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 22 }}>
            <View>
              <View style={styles.tableRow}>
                <View style={styles.labelCell} />
                {picked.map((c) => (
                  <View key={c.id} style={[styles.courseCard, { backgroundColor: tokens.surface, borderColor: tokens.outline2 }]}>
                    <GradientTile colors={c.gradient} style={styles.courseBanner} />
                    <Pressable onPress={() => toggleCompare(c.id)} style={styles.removeBtn} hitSlop={6}>
                      <CloseIcon size={11} color="#fff" />
                    </Pressable>
                    <Text numberOfLines={2} style={[styles.courseName, { color: tokens.onSurface }]}>
                      {c.name}
                    </Text>
                    <Text numberOfLines={1} style={[styles.courseUni, { color: tokens.onSurface2 }]}>
                      {c.uni}
                    </Text>
                  </View>
                ))}
              </View>

              {rowDefs.map((row) => (
                <View key={row.key} style={styles.tableRow}>
                  <View style={[styles.labelCell, { backgroundColor: tokens.surfaceVariant }]}>
                    <Text style={[styles.labelText, { color: tokens.onSurface2 }]}>{row.label}</Text>
                  </View>
                  {picked.map((c) => (
                    <View key={c.id} style={[styles.valueCell, { backgroundColor: tokens.surface, borderColor: tokens.outline2 }]}>
                      <Text style={[styles.valueText, { color: tokens.onSurface }]}>{c[row.key]}</Text>
                    </View>
                  ))}
                </View>
              ))}
            </View>
          </ScrollView>
        )}
      </ScrollView>
      <BottomNav active="compare" />
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 26 },
  title: { fontSize: 24, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', letterSpacing: -0.5 },
  sub: { fontSize: 14, marginTop: 6, marginBottom: 20, lineHeight: 20 },
  pickerRow: { gap: 9 },
  pickerChip: { paddingVertical: 10, paddingHorizontal: 15, borderRadius: 999, borderWidth: 1.5, maxWidth: 190 },
  pickerChipText: { fontSize: 12.5, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700' },
  emptyBox: { marginTop: 24, padding: 28, borderRadius: 16, borderWidth: 1.5, borderStyle: 'dashed', alignItems: 'center' },
  emptyText: { fontSize: 13, textAlign: 'center' },
  tableRow: { flexDirection: 'row' },
  labelCell: { width: 100, padding: 11, justifyContent: 'center', borderRadius: 10, marginRight: 8, marginBottom: 8 },
  labelText: { fontSize: 12, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700' },
  courseCard: { width: 150, borderRadius: 16, borderWidth: 1.5, padding: 12, marginRight: 8, marginBottom: 8, overflow: 'hidden' },
  courseBanner: { height: 54, borderRadius: 10, marginBottom: 10 },
  removeBtn: {
    position: 'absolute',
    top: 18,
    right: 18,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(0,0,0,.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  courseName: { fontSize: 12.5, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', lineHeight: 16 },
  courseUni: { fontSize: 11, marginTop: 4 },
  valueCell: { width: 150, padding: 11, borderRadius: 10, borderWidth: 1, justifyContent: 'center', marginRight: 8, marginBottom: 8 },
  valueText: { fontSize: 12, fontFamily: 'PlusJakartaSans_600SemiBold', fontWeight: '600' },
});
