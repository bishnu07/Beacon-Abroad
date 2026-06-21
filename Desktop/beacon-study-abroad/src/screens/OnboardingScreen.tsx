import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Slider from '@react-native-community/slider';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { ZoomIn, useAnimatedStyle, useSharedValue, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import { ChevronLeftIcon, CheckIcon, SparkleIcon } from '../icons';
import { PrimaryButton } from '../components/Buttons';
import { useAppTheme } from '../theme/ThemeContext';
import { useAppState } from '../state/AppStateContext';
import { RootStackParamList } from '../navigation/types';
import { budgets, careers, destinations, englishTests, levels, locations, stepSubtitles, stepTitles } from '../data/onboarding';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function OnboardingScreen() {
  const { tokens } = useAppTheme();
  const { profile, setProfileField, toggleInterest } = useAppState();
  const navigation = useNavigation<Nav>();
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState(0);
  const [building, setBuilding] = useState(false);
  const [profileReady, setProfileReady] = useState(false);

  const showHeader = step < 6;
  const canContinue = step === 1 ? profile.interests.length > 0 : true;

  const back = () => {
    if (step === 0) navigation.navigate('Login');
    else setStep((s) => s - 1);
  };

  const next = () => setStep((s) => s + 1);

  const buildProfile = () => {
    setStep(6);
    setBuilding(true);
    setTimeout(() => {
      setBuilding(false);
      setProfileReady(true);
    }, 2600);
  };

  return (
    <View style={{ flex: 1, backgroundColor: tokens.bg }}>
      <StatusBar style="dark" />
      {showHeader ? (
        <View style={[styles.header, { paddingTop: insets.top + 14 }]}>
          <Pressable onPress={back} style={[styles.backBtn, { borderColor: tokens.outline, backgroundColor: tokens.surface }]}>
            <ChevronLeftIcon size={19} color={tokens.onSurface} />
          </Pressable>
          <View style={[styles.progressTrack, { backgroundColor: tokens.surfaceVariant }]}>
            <View style={[styles.progressFill, { backgroundColor: tokens.primary, width: `${((step + 1) / 6) * 100}%` }]} />
          </View>
          <Text style={[styles.stepCount, { color: tokens.onSurface3 }]}>Step {step + 1} of 6</Text>
        </View>
      ) : null}

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {step < 6 ? (
          <>
            <Text style={[styles.title, { color: tokens.onSurface }]}>{stepTitles[step]}</Text>
            <Text style={[styles.sub, { color: tokens.onSurface2 }]}>{stepSubtitles[step]}</Text>
          </>
        ) : null}

        {step === 0 ? (
          <View style={{ gap: 11 }}>
            {levels.map((lv) => {
              const selected = profile.level === lv.id;
              return (
                <Pressable
                  key={lv.id}
                  onPress={() => setProfileField('level', lv.id)}
                  style={[
                    styles.optionCard,
                    { borderColor: selected ? tokens.primary : tokens.outline2, backgroundColor: selected ? tokens.primaryContainer : tokens.surface },
                  ]}
                >
                  <View style={[styles.levelBadge, { backgroundColor: selected ? tokens.primary : tokens.surfaceVariant }]}>
                    <Text style={[styles.levelBadgeText, { color: selected ? tokens.onPrimary : tokens.onSurface2 }]}>{lv.emoji}</Text>
                  </View>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={[styles.optionLabel, { color: selected ? tokens.onPrimaryContainer : tokens.onSurface }]}>{lv.label}</Text>
                    <Text style={[styles.optionSub, { color: selected ? tokens.onPrimaryContainer : tokens.onSurface2 }]}>{lv.sub}</Text>
                  </View>
                  {selected ? (
                    <View style={[styles.checkDot, { backgroundColor: tokens.primary }]}>
                      <CheckIcon size={12} color={tokens.onPrimary} />
                    </View>
                  ) : null}
                </Pressable>
              );
            })}
          </View>
        ) : null}

        {step === 1 ? (
          <View style={styles.grid}>
            {careers.map((c) => {
              const selected = profile.interests.includes(c.id);
              return (
                <Pressable
                  key={c.id}
                  onPress={() => toggleInterest(c.id)}
                  style={[styles.careerCard, { borderColor: selected ? tokens.primary : tokens.outline2 }]}
                >
                  <View style={[styles.careerBanner, { backgroundColor: c.gradient[0] }]}>
                    {selected ? (
                      <View style={styles.careerCheck}>
                        <CheckIcon size={11} color="#fff" />
                      </View>
                    ) : null}
                  </View>
                  <Text style={[styles.careerLabel, { color: tokens.onSurface }]}>{c.label}</Text>
                </Pressable>
              );
            })}
          </View>
        ) : null}

        {step === 2 ? (
          <View style={{ gap: 11 }}>
            {destinations.map((d) => {
              const selected = profile.destination === d.id;
              return (
                <Pressable
                  key={d.id}
                  onPress={() => setProfileField('destination', d.id)}
                  style={[
                    styles.optionCard,
                    { borderColor: selected ? tokens.primary : tokens.outline2, backgroundColor: selected ? tokens.primaryContainer : tokens.surface },
                  ]}
                >
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={[styles.optionLabel, { color: selected ? tokens.onPrimaryContainer : tokens.onSurface }]}>{d.label}</Text>
                    <Text style={[styles.optionSub, { color: selected ? tokens.onPrimaryContainer : tokens.onSurface2 }]}>{d.sub}</Text>
                  </View>
                  {selected ? (
                    <View style={[styles.checkDot, { backgroundColor: tokens.primary }]}>
                      <CheckIcon size={12} color={tokens.onPrimary} />
                    </View>
                  ) : null}
                </Pressable>
              );
            })}
          </View>
        ) : null}

        {step === 3 ? (
          <View style={{ gap: 11 }}>
            {budgets.map((b) => {
              const selected = profile.budget === b.id;
              return (
                <Pressable
                  key={b.id}
                  onPress={() => setProfileField('budget', b.id)}
                  style={[
                    styles.optionCard,
                    { borderColor: selected ? tokens.primary : tokens.outline2, backgroundColor: selected ? tokens.primaryContainer : tokens.surface },
                  ]}
                >
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={[styles.optionLabel, { color: selected ? tokens.onPrimaryContainer : tokens.onSurface }]}>{b.label}</Text>
                    <Text style={[styles.optionSub, { color: selected ? tokens.onPrimaryContainer : tokens.onSurface2 }]}>{b.sub}</Text>
                  </View>
                  {selected ? (
                    <View style={[styles.checkDot, { backgroundColor: tokens.primary }]}>
                      <CheckIcon size={12} color={tokens.onPrimary} />
                    </View>
                  ) : null}
                </Pressable>
              );
            })}
            <View style={[styles.switchRow, { backgroundColor: tokens.surface, borderColor: tokens.outline2 }]}>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={[styles.optionLabel, { color: tokens.onSurface }]}>Prioritize scholarships</Text>
                <Text style={[styles.optionSub, { color: tokens.onSurface2 }]}>Show funded options first</Text>
              </View>
              <Switch
                value={profile.scholarship}
                onValueChange={(v) => setProfileField('scholarship', v)}
                trackColor={{ false: tokens.surfaceVariant, true: tokens.primary }}
                thumbColor="#fff"
              />
            </View>
          </View>
        ) : null}

        {step === 4 ? (
          <View style={{ gap: 11 }}>
            {locations.map((l) => {
              const selected = profile.location === l.id;
              return (
                <Pressable
                  key={l.id}
                  onPress={() => setProfileField('location', l.id)}
                  style={[
                    styles.optionCard,
                    { borderColor: selected ? tokens.primary : tokens.outline2, backgroundColor: selected ? tokens.primaryContainer : tokens.surface },
                  ]}
                >
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={[styles.optionLabel, { color: selected ? tokens.onPrimaryContainer : tokens.onSurface }]}>{l.label}</Text>
                    <Text style={[styles.optionSub, { color: selected ? tokens.onPrimaryContainer : tokens.onSurface2 }]}>{l.sub}</Text>
                  </View>
                  {selected ? (
                    <View style={[styles.checkDot, { backgroundColor: tokens.primary }]}>
                      <CheckIcon size={12} color={tokens.onPrimary} />
                    </View>
                  ) : null}
                </Pressable>
              );
            })}
          </View>
        ) : null}

        {step === 5 ? (
          <View style={{ gap: 22 }}>
            <View style={[styles.gpaCard, { backgroundColor: tokens.surface, borderColor: tokens.outline2 }]}>
              <View style={styles.gpaHeaderRow}>
                <Text style={[styles.optionLabel, { color: tokens.onSurface }]}>GPA</Text>
                <Text style={[styles.gpaValue, { color: tokens.primary }]}>{profile.gpa.toFixed(1)}</Text>
              </View>
              <Slider
                value={profile.gpa}
                onValueChange={(v) => setProfileField('gpa', v)}
                minimumValue={2}
                maximumValue={4}
                step={0.1}
                minimumTrackTintColor={tokens.primary}
                maximumTrackTintColor={tokens.outline}
                thumbTintColor={tokens.primary}
              />
            </View>
            <View>
              <Text style={[styles.optionLabel, { color: tokens.onSurface, marginBottom: 11 }]}>English test</Text>
              <View style={styles.chipRow}>
                {englishTests.map((t) => {
                  const selected = profile.english === t;
                  return (
                    <Pressable
                      key={t}
                      onPress={() => setProfileField('english', t)}
                      style={[
                        styles.testChip,
                        { borderColor: selected ? tokens.primary : tokens.outline2, backgroundColor: selected ? tokens.primary : tokens.surface },
                      ]}
                    >
                      <Text style={[styles.testChipText, { color: selected ? tokens.onPrimary : tokens.onSurface }]}>{t}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </View>
        ) : null}

        {step === 6 ? <BuildingPanel building={building} profileReady={profileReady} /> : null}
      </ScrollView>

      {step < 5 ? (
        <View style={[styles.footer, { paddingBottom: insets.bottom + 18, backgroundColor: tokens.bg }]}>
          <PrimaryButton label="Continue" onPress={next} disabled={!canContinue} withArrow />
        </View>
      ) : null}
      {step === 5 ? (
        <View style={[styles.footer, { paddingBottom: insets.bottom + 18, backgroundColor: tokens.bg }]}>
          <PrimaryButton label="Build my profile" onPress={buildProfile} withArrow />
        </View>
      ) : null}
      {step === 6 && profileReady ? (
        <View style={[styles.footer, { paddingBottom: insets.bottom + 18, backgroundColor: tokens.bg }]}>
          <PrimaryButton label="View recommendations" onPress={() => navigation.navigate('Home')} withArrow />
        </View>
      ) : null}
    </View>
  );
}

function BuildingPanel({ building, profileReady }: { building: boolean; profileReady: boolean }) {
  const { tokens } = useAppTheme();
  const spin = useSharedValue(0);

  useEffect(() => {
    if (building) {
      spin.value = withRepeat(withTiming(360, { duration: 1000, easing: Easing.linear }), -1, false);
    }
  }, [building]);

  const spinStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${spin.value}deg` }] }));

  return (
    <View style={styles.buildingWrap}>
      {building ? (
        <>
          <Animated.View style={[styles.spinner, { borderColor: tokens.outline, borderTopColor: tokens.primary }, spinStyle]} />
          <Text style={[styles.buildingTitle, { color: tokens.onSurface }]}>Building your profile…</Text>
          <Text style={[styles.buildingSub, { color: tokens.onSurface2 }]}>Matching you to universities and courses</Text>
        </>
      ) : null}
      {profileReady ? (
        <Animated.View entering={ZoomIn.duration(450)} style={styles.successWrap}>
          <View style={[styles.successCircle, { backgroundColor: tokens.accent }]}>
            <CheckIcon size={30} color="#fff" strokeWidth={3.5} />
          </View>
          <Text style={[styles.buildingTitle, { color: tokens.onSurface }]}>Profile ready!</Text>
          <Text style={[styles.buildingSub, { color: tokens.onSurface2 }]}>We've matched you to your strongest options</Text>
          <View style={[styles.sparkleBadge, { backgroundColor: tokens.primaryContainer }]}>
            <SparkleIcon size={14} color={tokens.primary} />
            <Text style={[styles.sparkleBadgeText, { color: tokens.onPrimaryContainer }]}>Aria is ready to help</Text>
          </View>
        </Animated.View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 26, paddingBottom: 18, flexDirection: 'row', alignItems: 'center', gap: 13 },
  backBtn: { width: 40, height: 40, borderRadius: 13, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  progressTrack: { flex: 1, height: 6, borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 3 },
  stepCount: { fontSize: 12, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700' },
  scroll: { paddingHorizontal: 26, paddingBottom: 140, flexGrow: 1 },
  title: { fontSize: 24, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', letterSpacing: -0.5, marginBottom: 8 },
  sub: { fontSize: 14, marginBottom: 24, lineHeight: 20 },
  optionCard: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 17, borderWidth: 1.5 },
  levelBadge: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  levelBadgeText: { fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', fontSize: 14 },
  optionLabel: { fontSize: 15, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700' },
  optionSub: { fontSize: 12.5, marginTop: 3 },
  checkDot: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  careerCard: { width: '47.5%', borderRadius: 17, borderWidth: 1.5, overflow: 'hidden' },
  careerBanner: { height: 60, alignItems: 'flex-end', padding: 8 },
  careerCheck: { width: 22, height: 22, borderRadius: 11, backgroundColor: 'rgba(0,0,0,.28)', alignItems: 'center', justifyContent: 'center' },
  careerLabel: { fontSize: 13, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700', padding: 11 },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 17, borderWidth: 1.5 },
  gpaCard: { padding: 18, borderRadius: 18, borderWidth: 1.5 },
  gpaHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  gpaValue: { fontSize: 18, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800' },
  chipRow: { flexDirection: 'row', gap: 10 },
  testChip: { flex: 1, paddingVertical: 13, borderRadius: 13, borderWidth: 1.5, alignItems: 'center' },
  testChipText: { fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700', fontSize: 13.5 },
  footer: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 26, paddingTop: 14 },
  buildingWrap: { alignItems: 'center', justifyContent: 'center', paddingTop: 70, gap: 6 },
  spinner: { width: 56, height: 56, borderRadius: 28, borderWidth: 4, marginBottom: 18 },
  buildingTitle: { fontSize: 19, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800', marginTop: 4 },
  buildingSub: { fontSize: 13.5, textAlign: 'center' },
  successWrap: { alignItems: 'center', gap: 6 },
  successCircle: { width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  sparkleBadge: { flexDirection: 'row', alignItems: 'center', gap: 7, paddingVertical: 8, paddingHorizontal: 14, borderRadius: 999, marginTop: 16 },
  sparkleBadgeText: { fontSize: 12.5, fontFamily: 'PlusJakartaSans_700Bold', fontWeight: '700' },
});
