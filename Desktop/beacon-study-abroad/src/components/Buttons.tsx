import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { useAppTheme } from '../theme/ThemeContext';
import { ArrowRightIcon } from '../icons';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  withArrow?: boolean;
  style?: ViewStyle;
  loading?: boolean;
}

export function PrimaryButton({ label, onPress, disabled, withArrow, style, loading }: PrimaryButtonProps) {
  const { tokens } = useAppTheme();
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.primary,
        {
          backgroundColor: disabled ? tokens.surfaceVariant : tokens.primary,
          opacity: pressed && !disabled ? 0.9 : 1,
        },
        !disabled && styles.primaryShadow,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={tokens.onPrimary} />
      ) : (
        <View style={styles.row}>
          <Text style={[styles.primaryLabel, { color: disabled ? tokens.onSurface3 : tokens.onPrimary }]}>{label}</Text>
          {withArrow ? <ArrowRightIcon size={18} color={disabled ? tokens.onSurface3 : tokens.onPrimary} /> : null}
        </View>
      )}
    </Pressable>
  );
}

interface SecondaryButtonProps {
  label: string;
  onPress: () => void;
  style?: ViewStyle;
  icon?: React.ReactNode;
}

export function SecondaryButton({ label, onPress, style, icon }: SecondaryButtonProps) {
  const { tokens } = useAppTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.secondary,
        { borderColor: tokens.outline, backgroundColor: tokens.surface, opacity: pressed ? 0.85 : 1 },
        style,
      ]}
    >
      <View style={styles.row}>
        {icon}
        <Text style={[styles.secondaryLabel, { color: tokens.onSurface }]}>{label}</Text>
      </View>
    </Pressable>
  );
}

interface CircleIconButtonProps {
  onPress: () => void;
  children: React.ReactNode;
  size?: number;
  backgroundColor?: string;
  style?: ViewStyle;
}

export function CircleIconButton({ onPress, children, size = 40, backgroundColor, style }: CircleIconButtonProps) {
  const { tokens } = useAppTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          width: size,
          height: size,
          borderRadius: size * 0.32,
          backgroundColor: backgroundColor ?? tokens.surface,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: pressed ? 0.85 : 1,
        },
        styles.iconShadow,
        style,
      ]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  primary: {
    width: '100%',
    paddingVertical: 17,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryShadow: {
    shadowColor: '#4f46e5',
    shadowOpacity: 0.32,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  primaryLabel: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 16 },
  secondary: {
    paddingVertical: 15,
    borderWidth: 1.5,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryLabel: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 14 },
  iconShadow: {
    shadowColor: '#1a1924',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
});
