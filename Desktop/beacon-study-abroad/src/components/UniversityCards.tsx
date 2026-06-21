import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { GradientTile } from './GradientTile';
import { HeartIcon, StarIcon } from '../icons';
import { useAppTheme } from '../theme/ThemeContext';
import { useAppState } from '../state/AppStateContext';
import { RootStackParamList } from '../navigation/types';
import { University } from '../types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function TopMatchCard({ uni }: { uni: University }) {
  const { tokens } = useAppTheme();
  const { isSaved, toggleSave } = useAppState();
  const navigation = useNavigation<Nav>();
  const saved = isSaved(uni.id);
  return (
    <Pressable
      onPress={() => navigation.navigate('Detail', { id: uni.id })}
      style={[styles.card, { backgroundColor: tokens.surface, borderColor: tokens.outline2, shadowColor: tokens.shadowColor }]}
    >
      <GradientTile colors={uni.gradient} style={styles.heroBox}>
        <View style={styles.matchPill}>
          <View style={styles.matchDot} />
          <Text style={styles.matchPillText}>{uni.match}% match</Text>
        </View>
        <Pressable onPress={() => toggleSave(uni.id)} style={styles.heartBtn} hitSlop={6}>
          <HeartIcon size={16} filled={saved} />
        </Pressable>
        <Text style={styles.heroCity}>
          {uni.city.toUpperCase()}, {uni.country.toUpperCase()}
        </Text>
      </GradientTile>
      <View style={styles.body}>
        <Text style={[styles.name, { color: tokens.onSurface }]}>{uni.name}</Text>
        <View style={styles.metaRow}>
          <View style={[styles.ratingChip, { backgroundColor: tokens.amberContainer }]}>
            <StarIcon size={12} color={tokens.amber} />
            <Text style={[styles.ratingText, { color: tokens.amber }]}>{uni.rating}</Text>
          </View>
          <Text style={[styles.tuition, { color: tokens.onSurface2 }]}>{uni.tuition}</Text>
          {uni.scholarship ? (
            <View style={[styles.scholChip, { backgroundColor: tokens.accentContainer }]}>
              <Text style={[styles.scholText, { color: tokens.onAccentContainer }]}>Scholarship</Text>
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

export function UniListRow({ uni }: { uni: University }) {
  const { tokens } = useAppTheme();
  const { isSaved, toggleSave } = useAppState();
  const navigation = useNavigation<Nav>();
  const saved = isSaved(uni.id);
  return (
    <Pressable
      onPress={() => navigation.navigate('Detail', { id: uni.id })}
      style={[styles.listRow, { backgroundColor: tokens.surface, borderColor: tokens.outline2, shadowColor: tokens.shadowColor }]}
    >
      <GradientTile colors={uni.gradient} style={styles.listThumb}>
        <Pressable onPress={() => toggleSave(uni.id)} style={styles.listHeartBtn} hitSlop={6}>
          <HeartIcon size={13} filled={saved} />
        </Pressable>
      </GradientTile>
      <View style={styles.listBody}>
        <View style={styles.metaRow}>
          <View style={[styles.matchChipSm, { backgroundColor: tokens.accentContainer }]}>
            <Text style={[styles.matchChipSmText, { color: tokens.onAccentContainer }]}>{uni.match}% match</Text>
          </View>
          <View style={styles.ratingInline}>
            <StarIcon size={11} color={tokens.amber} />
            <Text style={[styles.ratingInlineText, { color: tokens.amber }]}>{uni.rating}</Text>
          </View>
        </View>
        <Text numberOfLines={1} style={[styles.listName, { color: tokens.onSurface }]}>
          {uni.name}
        </Text>
        <Text style={[styles.listCity, { color: tokens.onSurface2 }]}>
          {uni.city}, {uni.country}
        </Text>
        <Text style={[styles.listTuition, { color: tokens.onSurface }]}>{uni.tuition}</Text>
      </View>
    </Pressable>
  );
}

export function UniGridCard({ uni }: { uni: University }) {
  const { tokens } = useAppTheme();
  const { isSaved, toggleSave } = useAppState();
  const navigation = useNavigation<Nav>();
  const saved = isSaved(uni.id);
  return (
    <Pressable
      onPress={() => navigation.navigate('Detail', { id: uni.id })}
      style={[styles.gridCard, { backgroundColor: tokens.surface, borderColor: tokens.outline2, shadowColor: tokens.shadowColor }]}
    >
      <GradientTile colors={uni.gradient} style={styles.gridBanner}>
        <Text style={styles.gridMatchLabel}>{uni.match}%</Text>
        <Pressable onPress={() => toggleSave(uni.id)} style={styles.gridHeartBtn} hitSlop={6}>
          <HeartIcon size={13} filled={saved} />
        </Pressable>
      </GradientTile>
      <View style={styles.gridBody}>
        <Text numberOfLines={1} style={[styles.gridName, { color: tokens.onSurface }]}>
          {uni.name}
        </Text>
        <Text numberOfLines={1} style={[styles.gridCity, { color: tokens.onSurface2 }]}>
          {uni.city}, {uni.country}
        </Text>
        <Text style={[styles.gridTuition, { color: tokens.onSurface }]}>{uni.tuition}</Text>
      </View>
    </Pressable>
  );
}

export function SavedUniRow({ uni, showRemove }: { uni: University; showRemove?: boolean }) {
  const { tokens } = useAppTheme();
  const { isSaved, toggleSave } = useAppState();
  const navigation = useNavigation<Nav>();
  const saved = isSaved(uni.id);
  return (
    <Pressable
      onPress={() => navigation.navigate('Detail', { id: uni.id })}
      style={[styles.savedRow, { backgroundColor: tokens.surface, borderColor: tokens.outline2, shadowColor: tokens.shadowColor }]}
    >
      <GradientTile colors={uni.gradient} style={styles.savedAvatar} />
      <View style={styles.savedBody}>
        <Text numberOfLines={1} style={[styles.savedName, { color: tokens.onSurface }]}>
          {uni.name}
        </Text>
        <Text style={[styles.savedCity, { color: tokens.onSurface2 }]}>
          {uni.city}, {uni.country}
        </Text>
      </View>
      {showRemove ? (
        <Pressable onPress={() => toggleSave(uni.id)} style={[styles.savedRemoveBtn, { backgroundColor: tokens.surfaceVariant }]} hitSlop={6}>
          <HeartIcon size={16} filled={saved} />
        </Pressable>
      ) : (
        <Text style={[styles.savedMatch, { color: tokens.primary }]}>{uni.match}%</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 24, overflow: 'hidden', borderWidth: 1 },
  heroBox: { height: 104, justifyContent: 'flex-end' },
  matchPill: {
    position: 'absolute',
    top: 12,
    left: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 6,
    paddingHorizontal: 11,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,.92)',
  },
  matchDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#0e9384' },
  matchPillText: { fontSize: 12, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', color: '#0b3b35' },
  heartBtn: {
    position: 'absolute',
    top: 12,
    right: 14,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCity: { color: '#fff', fontSize: 11, fontFamily: 'PlusJakartaSans_600SemiBold', fontWeight: '600', letterSpacing: 0.4, marginLeft: 14, marginBottom: 12 },
  body: { padding: 16, paddingTop: 14 },
  name: { fontSize: 16.5, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', letterSpacing: -0.3 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10, flexWrap: 'wrap' },
  ratingChip: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 5, paddingHorizontal: 10, borderRadius: 9 },
  ratingText: { fontSize: 12, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700' },
  tuition: { fontSize: 13, fontFamily: 'PlusJakartaSans_600SemiBold', fontWeight: '600' },
  scholChip: { paddingVertical: 5, paddingHorizontal: 10, borderRadius: 9 },
  scholText: { fontSize: 11.5, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700' },

  listRow: { flexDirection: 'row', gap: 14, padding: 13, borderRadius: 20, borderWidth: 1 },
  listThumb: { width: 74, height: 90, borderRadius: 15, overflow: 'hidden' },
  listHeartBtn: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  listBody: { flex: 1, minWidth: 0, justifyContent: 'center' },
  matchChipSm: { paddingVertical: 3, paddingHorizontal: 8, borderRadius: 7 },
  matchChipSmText: { fontSize: 11, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800' },
  ratingInline: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  ratingInlineText: { fontSize: 12, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700' },
  listName: { fontSize: 15.5, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', marginTop: 5 },
  listCity: { fontSize: 12.5, marginTop: 3 },
  listTuition: { fontSize: 13, fontFamily: 'PlusJakartaSans_600SemiBold', fontWeight: '600', marginTop: 6 },

  gridCard: { borderRadius: 18, overflow: 'hidden', borderWidth: 1 },
  gridBanner: { height: 80 },
  gridMatchLabel: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingVertical: 3,
    paddingHorizontal: 7,
    borderRadius: 7,
    backgroundColor: 'rgba(255,255,255,.92)',
    color: '#0b3b35',
    fontSize: 10.5,
    fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800',
    overflow: 'hidden',
  },
  gridHeartBtn: {
    position: 'absolute',
    top: 7,
    right: 7,
    width: 25,
    height: 25,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridBody: { padding: 12, paddingTop: 11 },
  gridName: { fontSize: 13.5, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800' },
  gridCity: { fontSize: 11.5, marginTop: 4 },
  gridTuition: { fontSize: 12.5, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700', marginTop: 7 },

  savedRow: { flexDirection: 'row', alignItems: 'center', gap: 13, padding: 11, borderRadius: 18, borderWidth: 1 },
  savedAvatar: { width: 48, height: 48, borderRadius: 13 },
  savedBody: { flex: 1, minWidth: 0 },
  savedName: { fontSize: 14.5, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700' },
  savedCity: { fontSize: 12, marginTop: 2 },
  savedMatch: { fontSize: 12, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800' },
  savedRemoveBtn: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
});
