import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';

import { useTheme } from '@/theme';

// Shows the error with a retry button if a screen crashes, instead of closing the app.
export { ErrorBoundary } from 'expo-router';

export default function RootLayout() {
  const theme = useTheme();
  const base = useColorScheme() === 'dark' ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...base,
    colors: {
      ...base.colors,
      primary: theme.accent,
      background: theme.background,
      card: theme.background,
      text: theme.text,
      border: theme.border,
    },
  };

  // The native window behind the screens is white by default and shows during transitions.
  useEffect(() => {
    SystemUI.setBackgroundColorAsync(theme.background).catch((error) =>
      console.warn('Could not set the window background', error),
    );
  }, [theme.background]);

  return (
    <ThemeProvider value={navigationTheme}>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShadowVisible: false, headerBackButtonDisplayMode: 'minimal' }}>
        <Stack.Screen name="index" options={{ title: 'Buy side', headerLargeTitleEnabled: true }} />
      </Stack>
    </ThemeProvider>
  );
}
