import React, { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SendIcon, SparkleIcon } from '../icons';
import { AiBubble, TypingDots, UserBubble } from '../components/ChatBubble';
import { BottomNav, BOTTOM_NAV_HEIGHT } from '../components/BottomNav';
import { useAppTheme } from '../theme/ThemeContext';
import { useAppState } from '../state/AppStateContext';
import { suggestedPrompts } from '../data/ai';

export function AriaScreen() {
  const { tokens } = useAppTheme();
  const { aiMsgs, aiTyping, sendToAria } = useAppState();
  const insets = useSafeAreaInsets();
  const [draft, setDraft] = useState('');
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    requestAnimationFrame(() => scrollRef.current?.scrollToEnd({ animated: true }));
  }, [aiMsgs, aiTyping]);

  const submit = () => {
    const t = draft.trim();
    if (!t) return;
    sendToAria(t);
    setDraft('');
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: tokens.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar style="light" />
      <LinearGradient colors={['#5b52f0', '#4f46e5', '#3d31bd']} style={[styles.header, { paddingTop: insets.top + 14 }]}>
        <View style={styles.headerRow}>
          <View style={styles.avatar}>
            <SparkleIcon size={20} color="#fff" />
          </View>
          <View>
            <Text style={styles.headerTitle}>Aria</Text>
            <View style={styles.onlineRow}>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineText}>Online</Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      <ScrollView ref={scrollRef} contentContainerStyle={styles.messages} showsVerticalScrollIndicator={false}>
        {aiMsgs.map((m) => (m.role === 'ai' ? <AiBubble key={m.id} text={m.text} /> : <UserBubble key={m.id} text={m.text} />))}
        {aiTyping ? <TypingDots /> : null}
      </ScrollView>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.promptsRow}>
        {suggestedPrompts.map((p) => (
          <Pressable key={p} onPress={() => sendToAria(p)} style={[styles.promptChip, { backgroundColor: tokens.surface, borderColor: tokens.outline }]}>
            <Text style={[styles.promptText, { color: tokens.onSurface2 }]}>{p}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={[styles.inputRow, { backgroundColor: tokens.surface, borderTopColor: tokens.outline2, paddingBottom: Math.max(insets.bottom, 14) + BOTTOM_NAV_HEIGHT }]}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder="Ask Aria anything…"
          placeholderTextColor={tokens.onSurface3}
          style={[styles.input, { backgroundColor: tokens.surfaceVariant, color: tokens.onSurface }]}
          onSubmitEditing={submit}
        />
        <Pressable onPress={submit} disabled={!draft.trim()} style={[styles.sendBtn, { backgroundColor: draft.trim() ? tokens.primary : tokens.surfaceVariant }]}>
          <SendIcon size={18} color={draft.trim() ? tokens.onPrimary : tokens.onSurface3} />
        </Pressable>
      </View>
      <BottomNav active="ai" />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 26, paddingBottom: 18 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(255,255,255,.18)', alignItems: 'center', justifyContent: 'center' },
  headerTitle: { color: '#fff', fontSize: 18, fontFamily: 'PlusJakartaSans_800ExtraBold', fontWeight: '800' },
  onlineRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 2 },
  onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#5fe3cf' },
  onlineText: { color: 'rgba(255,255,255,.8)', fontSize: 12, fontFamily: 'PlusJakartaSans_600SemiBold', fontWeight: '600' },
  messages: { padding: 22, gap: 14, flexGrow: 1 },
  promptsRow: { gap: 9, paddingHorizontal: 22, paddingBottom: 12 },
  promptChip: { paddingVertical: 9, paddingHorizontal: 14, borderRadius: 999, borderWidth: 1.5 },
  promptText: { fontSize: 12.5, fontFamily: 'PlusJakartaSans_600SemiBold', fontWeight: '600' },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 18, paddingTop: 14, borderTopWidth: 1 },
  input: { flex: 1, paddingVertical: 13, paddingHorizontal: 16, borderRadius: 999, fontSize: 14 },
  sendBtn: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
});
