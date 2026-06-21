import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GridIcon, ListIcon, SearchIcon } from '../icons';
import { BottomNav, BOTTOM_NAV_HEIGHT } from '../components/BottomNav';
import { UniGridCard, UniListRow } from '../components/UniversityCards';
import { useAppTheme } from '../theme/ThemeContext';
import { universities } from '../data/universities';
import { University } from '../types';

type FilterKey = 'all' | 'scholarship' | 'low' | 'usa' | 'europe' | 'uk' | 'asia' | 'australia';

const filters: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'scholarship', label: 'Scholarship' },
  { key: 'low', label: 'Low budget' },
  { key: 'usa', label: 'USA / Canada' },
  { key: 'europe', label: 'Europe' },
  { key: 'uk', label: 'UK' },
  { key: 'asia', label: 'Asia' },
  { key: 'australia', label: 'Australia' },
];

function matchesFilter(u: University, key: FilterKey) {
  if (key === 'all') return true;
  if (key === 'scholarship') return u.scholarship;
  if (key === 'low') return u.budget === 'low';
  return u.region === key;
}

export function ExploreScreen() {
  const { tokens } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [view, setView] = useState<'list' | 'grid'>('list');
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return universities.filter((u) => matchesFilter(u, activeFilter) && (q === '' || u.name.toLowerCase().includes(q) || u.city.toLowerCase().includes(q)));
  }, [activeFilter, query]);

  return (
    <View style={{ flex: 1, backgroundColor: tokens.bg }}>
      <StatusBar style="dark" />
      <View style={[styles.header, { paddingTop: insets.top + 14 }]}>
        <View style={styles.headerTopRow}>
          <Text style={[styles.title, { color: tokens.onSurface }]}>Explore</Text>
          <View style={[styles.toggleGroup, { backgroundColor: tokens.surfaceVariant }]}>
            <Pressable onPress={() => setView('list')} style={[styles.toggleBtn, view === 'list' && { backgroundColor: tokens.surface }]}>
              <ListIcon size={16} color={view === 'list' ? tokens.onSurface : tokens.onSurface3} />
            </Pressable>
            <Pressable onPress={() => setView('grid')} style={[styles.toggleBtn, view === 'grid' && { backgroundColor: tokens.surface }]}>
              <GridIcon size={16} color={view === 'grid' ? tokens.onSurface : tokens.onSurface3} />
            </Pressable>
          </View>
        </View>

        <View style={[styles.searchBar, { backgroundColor: tokens.surface, borderColor: tokens.outline }]}>
          <SearchIcon size={17} color={tokens.onSurface3} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search universities, cities…"
            placeholderTextColor={tokens.onSurface3}
            style={[styles.searchInput, { color: tokens.onSurface }]}
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          {filters.map((f) => {
            const active = activeFilter === f.key;
            return (
              <Pressable
                key={f.key}
                onPress={() => setActiveFilter(f.key)}
                style={[styles.chip, { backgroundColor: active ? tokens.primary : tokens.surface, borderColor: active ? tokens.primary : tokens.outline }]}
              >
                <Text style={[styles.chipText, { color: active ? tokens.onPrimary : tokens.onSurface2 }]}>{f.label}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Text style={[styles.resultCount, { color: tokens.onSurface3 }]}>{results.length} universities</Text>
      </View>

      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: BOTTOM_NAV_HEIGHT + 24 }]} showsVerticalScrollIndicator={false}>
        {view === 'list' ? (
          <View style={{ gap: 12 }}>
            {results.map((u) => (
              <UniListRow key={u.id} uni={u} />
            ))}
          </View>
        ) : (
          <View style={styles.grid}>
            {results.map((u) => (
              <View key={u.id} style={styles.gridItem}>
                <UniGridCard uni={u} />
              </View>
            ))}
          </View>
        )}
      </ScrollView>
      <BottomNav active="explore" />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 26, paddingBottom: 14, gap: 14 },
  headerTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 24, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', letterSpacing: -0.5 },
  toggleGroup: { flexDirection: 'row', borderRadius: 11, padding: 3, gap: 2 },
  toggleBtn: { width: 32, height: 32, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  searchBar: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1.5, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12 },
  searchInput: { flex: 1, fontSize: 14 },
  filterRow: { gap: 9, paddingVertical: 2 },
  chip: { paddingVertical: 9, paddingHorizontal: 14, borderRadius: 999, borderWidth: 1.5 },
  chipText: { fontSize: 12.5, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700' },
  resultCount: { fontSize: 12.5, fontFamily: 'PlusJakartaSans_600SemiBold', fontWeight: '600' },
  scroll: { paddingHorizontal: 26, paddingTop: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  gridItem: { width: '47.5%' },
});
