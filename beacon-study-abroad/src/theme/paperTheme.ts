import { MD3LightTheme, MD3DarkTheme, configureFonts } from 'react-native-paper';
import { darkTokens, lightTokens } from './tokens';

const baseFonts = configureFonts({
  config: { fontFamily: 'PlusJakartaSans_500Medium' },
});

export const paperLightTheme = {
  ...MD3LightTheme,
  fonts: baseFonts,
  roundness: 16,
  colors: {
    ...MD3LightTheme.colors,
    primary: lightTokens.primary,
    onPrimary: lightTokens.onPrimary,
    primaryContainer: lightTokens.primaryContainer,
    onPrimaryContainer: lightTokens.onPrimaryContainer,
    secondary: lightTokens.accent,
    secondaryContainer: lightTokens.accentContainer,
    onSecondaryContainer: lightTokens.onAccentContainer,
    background: lightTokens.bg,
    surface: lightTokens.surface,
    surfaceVariant: lightTokens.surfaceVariant,
    onSurface: lightTokens.onSurface,
    onSurfaceVariant: lightTokens.onSurface2,
    outline: lightTokens.outline,
    outlineVariant: lightTokens.outline2,
  },
};

export const paperDarkTheme = {
  ...MD3DarkTheme,
  fonts: baseFonts,
  roundness: 16,
  colors: {
    ...MD3DarkTheme.colors,
    primary: darkTokens.primary,
    onPrimary: darkTokens.onPrimary,
    primaryContainer: darkTokens.primaryContainer,
    onPrimaryContainer: darkTokens.onPrimaryContainer,
    secondary: darkTokens.accent,
    secondaryContainer: darkTokens.accentContainer,
    onSecondaryContainer: darkTokens.onAccentContainer,
    background: darkTokens.bg,
    surface: darkTokens.surface,
    surfaceVariant: darkTokens.surfaceVariant,
    onSurface: darkTokens.onSurface,
    onSurfaceVariant: darkTokens.onSurface2,
    outline: darkTokens.outline,
    outlineVariant: darkTokens.outline2,
  },
};
