import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppleIcon, ChevronLeftIcon, FacebookIcon, GoogleIcon, SparkleIcon } from '../icons';
import { PrimaryButton } from '../components/Buttons';
import { useAppTheme } from '../theme/ThemeContext';
import { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type AuthMode = 'signin' | 'signup';

export function LoginScreen() {
  const { tokens } = useAppTheme();
  const navigation = useNavigation<Nav>();
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');

  const canAuth = email.includes('@') && pw.length >= 1;
  const isSignin = mode === 'signin';

  const authNext = () => navigation.navigate('Onboarding');

  return (
    <View style={{ flex: 1, backgroundColor: tokens.bg }}>
      <StatusBar style={tokens === undefined ? 'auto' : 'dark'} />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 14 }]} showsVerticalScrollIndicator={false}>
        <Pressable
          onPress={() => navigation.navigate('Landing')}
          style={[styles.backBtn, { borderColor: tokens.outline, backgroundColor: tokens.surface }]}
        >
          <ChevronLeftIcon size={19} color={tokens.onSurface} />
        </Pressable>

        <View style={styles.logoBox}>
          <SparkleIcon size={28} color="#fff" />
        </View>
        <Text style={[styles.title, { color: tokens.onSurface }]}>{isSignin ? 'Welcome back' : 'Create your account'}</Text>
        <Text style={[styles.sub, { color: tokens.onSurface2 }]}>
          {isSignin ? 'Sign in to pick up where you left off.' : 'Join Beacon and find your perfect university.'}
        </Text>

        <View style={[styles.tabs, { backgroundColor: tokens.surfaceVariant }]}>
          <Pressable
            onPress={() => setMode('signin')}
            style={[styles.tab, isSignin && { backgroundColor: tokens.surface, shadowColor: tokens.shadowColor, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 }]}
          >
            <Text style={[styles.tabText, { color: isSignin ? tokens.onSurface : tokens.onSurface2 }]}>Sign in</Text>
          </Pressable>
          <Pressable
            onPress={() => setMode('signup')}
            style={[styles.tab, !isSignin && { backgroundColor: tokens.surface, shadowColor: tokens.shadowColor, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 }]}
          >
            <Text style={[styles.tabText, { color: !isSignin ? tokens.onSurface : tokens.onSurface2 }]}>Sign up</Text>
          </Pressable>
        </View>

        <View style={{ gap: 11 }}>
          <Pressable onPress={authNext} style={[styles.socialBtn, { backgroundColor: tokens.onSurface }]}>
            <AppleIcon size={19} color={tokens.surface} />
            <Text style={[styles.socialText, { color: tokens.surface }]}>Continue with Apple</Text>
          </Pressable>
          <Pressable onPress={authNext} style={[styles.socialBtn, { backgroundColor: tokens.surface, borderWidth: 1.5, borderColor: tokens.outline }]}>
            <GoogleIcon size={19} />
            <Text style={[styles.socialText, { color: tokens.onSurface }]}>Continue with Google</Text>
          </Pressable>
          <Pressable onPress={authNext} style={[styles.socialBtn, { backgroundColor: '#1877F2' }]}>
            <FacebookIcon size={19} color="#fff" />
            <Text style={[styles.socialText, { color: '#fff' }]}>Continue with Facebook</Text>
          </Pressable>
        </View>

        <View style={styles.divider}>
          <View style={[styles.dividerLine, { backgroundColor: tokens.outline }]} />
          <Text style={[styles.dividerText, { color: tokens.onSurface3 }]}>or with email</Text>
          <View style={[styles.dividerLine, { backgroundColor: tokens.outline }]} />
        </View>

        <View style={{ gap: 12 }}>
          <View>
            <Text style={[styles.label, { color: tokens.onSurface2 }]}>Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="you@email.com"
              placeholderTextColor={tokens.onSurface3}
              keyboardType="email-address"
              autoCapitalize="none"
              style={[styles.input, { borderColor: tokens.outline, backgroundColor: tokens.surface, color: tokens.onSurface }]}
            />
          </View>
          <View>
            <Text style={[styles.label, { color: tokens.onSurface2 }]}>Password</Text>
            <TextInput
              value={pw}
              onChangeText={setPw}
              placeholder="••••••••"
              placeholderTextColor={tokens.onSurface3}
              secureTextEntry
              style={[styles.input, { borderColor: tokens.outline, backgroundColor: tokens.surface, color: tokens.onSurface }]}
            />
          </View>
          {isSignin ? (
            <Text style={[styles.forgot, { color: tokens.primary }]}>Forgot password?</Text>
          ) : null}
        </View>

        <PrimaryButton
          label={isSignin ? 'Sign in' : 'Create account'}
          onPress={authNext}
          disabled={!canAuth}
          style={styles.submit}
        />

        <Text style={[styles.terms, { color: tokens.onSurface3 }]}>
          By continuing you agree to Beacon's <Text style={{ color: tokens.onSurface2, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700' }}>Terms</Text> &{' '}
          <Text style={{ color: tokens.onSurface2, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700' }}>Privacy Policy</Text>.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 26, paddingBottom: 36 },
  backBtn: { width: 40, height: 40, borderRadius: 13, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginBottom: 22 },
  logoBox: {
    width: 56,
    height: 56,
    borderRadius: 17,
    backgroundColor: '#4f46e5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: { fontSize: 27, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', letterSpacing: -0.6 },
  sub: { fontSize: 14.5, marginTop: 8, marginBottom: 22, lineHeight: 21 },
  tabs: { flexDirection: 'row', gap: 5, padding: 5, borderRadius: 14, marginBottom: 22 },
  tab: { flex: 1, paddingVertical: 11, borderRadius: 10, alignItems: 'center' },
  tabText: { fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700', fontSize: 14 },
  socialBtn: { width: '100%', paddingVertical: 15, borderRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  socialText: { fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700', fontSize: 15 },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 14, marginVertical: 22 },
  dividerLine: { flex: 1, height: 1 },
  dividerText: { fontSize: 12.5, fontFamily: 'PlusJakartaSans_600SemiBold', fontWeight: '600' },
  label: { fontSize: 12.5, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700', marginBottom: 7 },
  input: { width: '100%', paddingVertical: 15, paddingHorizontal: 16, borderWidth: 1.5, borderRadius: 14, fontSize: 14.5 },
  forgot: { fontSize: 12.5, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700', textAlign: 'right' },
  submit: { marginTop: 18 },
  terms: { fontSize: 12, lineHeight: 18, textAlign: 'center', marginTop: 18 },
});
