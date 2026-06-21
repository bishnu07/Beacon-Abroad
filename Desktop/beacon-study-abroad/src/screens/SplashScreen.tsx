import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, {
  Easing,
  FadeInUp,
  ZoomIn,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { SparkleIcon } from '../icons';
import { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function SplashScreen() {
  const navigation = useNavigation<Nav>();
  const pulse = useSharedValue(1);
  const pulseOpacity = useSharedValue(0.55);
  const spin = useSharedValue(0);

  useEffect(() => {
    pulse.value = withRepeat(withSequence(withTiming(1.12, { duration: 1200 }), withTiming(1, { duration: 1200 })), -1, false);
    pulseOpacity.value = withRepeat(withSequence(withTiming(0.9, { duration: 1200 }), withTiming(0.55, { duration: 1200 })), -1, false);
    spin.value = withRepeat(withTiming(360, { duration: 1000, easing: Easing.linear }), -1, false);
    const t = setTimeout(() => navigation.replace('Landing'), 2200);
    return () => clearTimeout(t);
  }, []);

  const pulseStyle = useAnimatedStyle(() => ({ transform: [{ scale: pulse.value }], opacity: pulseOpacity.value }));
  const spinStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${spin.value}deg` }] }));

  return (
    <LinearGradient colors={['#5b52f0', '#4f46e5', '#3b2db8']} style={styles.container}>
      <StatusBar style="light" />
      <Animated.View entering={ZoomIn.duration(700)} style={styles.logoWrap}>
        <Animated.View style={[styles.pulse, pulseStyle]} />
        <View style={styles.logoBox}>
          <SparkleIcon size={46} color="#fff" />
        </View>
      </Animated.View>
      <Animated.View entering={FadeInUp.delay(200).duration(700)} style={styles.textWrap}>
        <Text style={styles.title}>Beacon</Text>
        <Text style={styles.subtitle}>Your AI study-abroad advisor</Text>
      </Animated.View>
      <Animated.View style={[styles.spinner, spinStyle]} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 26 },
  logoWrap: { width: 96, height: 96, alignItems: 'center', justifyContent: 'center' },
  pulse: { position: 'absolute', width: 140, height: 140, borderRadius: 34, backgroundColor: 'rgba(255,255,255,.14)' },
  logoBox: {
    width: 96,
    height: 96,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,.32)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: { alignItems: 'center' },
  title: { fontSize: 32, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', color: '#fff', letterSpacing: -0.5 },
  subtitle: { fontSize: 15, fontFamily: 'PlusJakartaSans_500Medium', fontWeight: '500', color: 'rgba(255,255,255,.82)', marginTop: 4 },
  spinner: {
    position: 'absolute',
    bottom: 64,
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,.25)',
    borderTopColor: '#fff',
  },
});
