import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppTheme } from '../theme/ThemeContext';
import { CompareTabIcon, HomeTabIcon, ProfileTabIcon, SearchIcon, SparkleIcon } from '../icons';
import { RootStackParamList, TabKey } from '../navigation/types';

export function BottomNav({ active }: { active: TabKey }) {
  const { tokens } = useAppTheme();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const colorFor = (key: TabKey) => (active === key ? tokens.primary : tokens.onSurface3);

  const items: { key: TabKey; label: string; onPress: () => void; renderIcon: (color: string) => React.ReactNode }[] = [
    { key: 'home', label: 'Home', onPress: () => navigation.navigate('Home'), renderIcon: (c) => <HomeTabIcon color={c} /> },
    { key: 'explore', label: 'Explore', onPress: () => navigation.navigate('Explore'), renderIcon: (c) => <SearchIcon size={24} color={c} /> },
    { key: 'compare', label: 'Compare', onPress: () => navigation.navigate('Compare'), renderIcon: (c) => <CompareTabIcon color={c} /> },
    { key: 'ai', label: 'Aria', onPress: () => navigation.navigate('Aria'), renderIcon: (c) => <SparkleIcon size={24} color={c} /> },
    { key: 'profile', label: 'Profile', onPress: () => navigation.navigate('Profile'), renderIcon: (c) => <ProfileTabIcon color={c} /> },
  ];

  return (
    <View
      style={[
        styles.bar,
        {
          backgroundColor: tokens.surface,
          borderTopColor: tokens.outline2,
          paddingBottom: Math.max(insets.bottom, 14),
        },
      ]}
    >
      {items.map((item) => {
        const color = colorFor(item.key);
        return (
          <Pressable key={item.key} onPress={item.onPress} style={styles.item}>
            {item.renderIcon(color)}
            <Text style={[styles.label, { color }]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export const BOTTOM_NAV_HEIGHT = 84;

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 9,
    paddingHorizontal: 14,
    borderTopWidth: 1,
    shadowColor: '#14122d',
    shadowOpacity: 0.07,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: -6 },
    elevation: 12,
  },
  item: { alignItems: 'center', gap: 4, paddingVertical: 4, paddingHorizontal: 8 },
  label: { fontSize: 10.5, fontFamily: 'PlusJakartaSans_700Bold' },
});
