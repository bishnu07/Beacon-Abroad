import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppTheme } from '../theme/ThemeContext';

export function ThemeToggleButton() {
  const { dark, tokens, toggleTheme } = useAppTheme();
  const insets = useSafeAreaInsets();
  return (
    <Pressable
      onPress={toggleTheme}
      style={[
        styles.btn,
        { top: insets.top + 8, backgroundColor: tokens.surface, borderColor: tokens.outline, shadowColor: tokens.shadowColor },
      ]}
    >
      <Text style={[styles.icon, { color: tokens.onSurface }]}>{dark ? '☼' : '☾'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    position: 'absolute',
    right: 18,
    zIndex: 200,
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  icon: { fontSize: 17, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700' },
});
