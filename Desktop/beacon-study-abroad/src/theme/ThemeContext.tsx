import React, { createContext, useContext, useMemo, useState } from 'react';
import { ColorTokens, darkTokens, lightTokens } from './tokens';
import { paperDarkTheme, paperLightTheme } from './paperTheme';

export type ThemeMode = 'light' | 'dark';

interface ThemeContextValue {
  mode: ThemeMode;
  dark: boolean;
  tokens: ColorTokens;
  paperTheme: typeof paperLightTheme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function AppThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('light');

  const value = useMemo<ThemeContextValue>(() => {
    const dark = mode === 'dark';
    return {
      mode,
      dark,
      tokens: dark ? darkTokens : lightTokens,
      paperTheme: dark ? paperDarkTheme : paperLightTheme,
      toggleTheme: () => setMode((m) => (m === 'dark' ? 'light' : 'dark')),
    };
  }, [mode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useAppTheme must be used within AppThemeProvider');
  return ctx;
}
