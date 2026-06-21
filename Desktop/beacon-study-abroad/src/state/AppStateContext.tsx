import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { ariaReply, initialAiMessage } from '../data/ai';
import { ChatMessage, UserProfile } from '../types';

const defaultProfile: UserProfile = {
  level: 'masters',
  interests: ['cs'],
  destination: 'usa',
  budget: 'medium',
  scholarship: true,
  location: 'big',
  gpa: 3.4,
  english: 'IELTS',
};

interface AppStateValue {
  profile: UserProfile;
  setProfileField: <K extends keyof UserProfile>(key: K, value: UserProfile[K]) => void;
  toggleInterest: (id: string) => void;

  saved: string[];
  isSaved: (id: string) => boolean;
  toggleSave: (id: string) => void;

  compareIds: string[];
  toggleCompare: (id: string) => void;

  aiMsgs: ChatMessage[];
  aiTyping: boolean;
  sendToAria: (text: string) => void;

  resetSession: () => void;
}

const AppStateContext = createContext<AppStateValue | undefined>(undefined);

let msgCounter = 0;
const nextMsgId = () => `m${++msgCounter}`;

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [saved, setSaved] = useState<string[]>(['eth', 'nus']);
  const [compareIds, setCompareIds] = useState<string[]>(['cs-tor', 'ds-imp', 'cs-nus']);
  const [aiMsgs, setAiMsgs] = useState<ChatMessage[]>([{ id: nextMsgId(), role: 'ai', text: initialAiMessage }]);
  const [aiTyping, setAiTyping] = useState(false);
  const replyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setProfileField = useCallback(<K extends keyof UserProfile>(key: K, value: UserProfile[K]) => {
    setProfile((p) => ({ ...p, [key]: value }));
  }, []);

  const toggleInterest = useCallback((id: string) => {
    setProfile((p) => {
      const has = p.interests.includes(id);
      return { ...p, interests: has ? p.interests.filter((x) => x !== id) : [...p.interests, id] };
    });
  }, []);

  const isSaved = useCallback((id: string) => saved.includes(id), [saved]);

  const toggleSave = useCallback((id: string) => {
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }, []);

  const toggleCompare = useCallback((id: string) => {
    setCompareIds((ids) => {
      if (ids.includes(id)) return ids.filter((x) => x !== id);
      if (ids.length >= 3) return ids;
      return [...ids, id];
    });
  }, []);

  const sendToAria = useCallback((text: string) => {
    const t = text.trim();
    if (!t) return;
    setAiMsgs((m) => [...m, { id: nextMsgId(), role: 'me', text: t }]);
    setAiTyping(true);
    if (replyTimer.current) clearTimeout(replyTimer.current);
    replyTimer.current = setTimeout(() => {
      setAiMsgs((m) => [...m, { id: nextMsgId(), role: 'ai', text: ariaReply(t) }]);
      setAiTyping(false);
    }, 1300);
  }, []);

  const resetSession = useCallback(() => {
    setProfile(defaultProfile);
  }, []);

  const value = useMemo<AppStateValue>(
    () => ({
      profile,
      setProfileField,
      toggleInterest,
      saved,
      isSaved,
      toggleSave,
      compareIds,
      toggleCompare,
      aiMsgs,
      aiTyping,
      sendToAria,
      resetSession,
    }),
    [profile, setProfileField, toggleInterest, saved, isSaved, toggleSave, compareIds, toggleCompare, aiMsgs, aiTyping, sendToAria, resetSession]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
