import React from 'react';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { PaperProvider } from 'react-native-paper';
import {
  useFonts,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { AppThemeProvider, useAppTheme } from './src/theme/ThemeContext';
import { AppStateProvider } from './src/state/AppStateContext';
import { RootNavigator } from './src/navigation/RootNavigator';
import { ThemeToggleButton } from './src/components/ThemeToggleButton';

function Root() {
  const { tokens, paperTheme } = useAppTheme();
  return (
    <PaperProvider theme={paperTheme}>
      <View style={{ flex: 1, backgroundColor: tokens.bg }}>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
        <ThemeToggleButton />
      </View>
    </PaperProvider>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
  });

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AppThemeProvider>
          <AppStateProvider>
            <Root />
          </AppStateProvider>
        </AppThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
