import { Stack, usePathname } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { StoreProvider, useStore } from '../lib/store';
import { colors } from '../lib/ui';

function Routes() {
  const { ready, user } = useStore();
  const pathname = usePathname();

  useEffect(() => {
    if (__DEV__) console.log(`[screen] ${pathname}`);
  }, [pathname]);

  if (!ready) {
    return <View style={{ flex: 1, justifyContent: 'center' }}><ActivityIndicator color={colors.primary} /></View>;
  }

  return (
    <Stack
      screenOptions={{
        headerTintColor: colors.primary,
        headerTitleStyle: { color: colors.text, fontWeight: '700' },
        headerStyle: { backgroundColor: colors.bg },
        headerShadowVisible: false,
        headerBackButtonDisplayMode: 'minimal',
      }}
    >
      <Stack.Protected guard={!user}>
        <Stack.Screen name="welcome" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ title: '' }} />
        <Stack.Screen name="signup" options={{ title: '' }} />
        <Stack.Screen name="forgot" options={{ title: '' }} />
      </Stack.Protected>
      <Stack.Protected guard={!!user}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="services" options={{ title: 'Our services' }} />
        <Stack.Screen name="new" options={{ title: 'New request' }} />
        <Stack.Screen name="job/[id]" options={{ title: 'Job details' }} />
        <Stack.Screen name="complete/[id]" options={{ title: 'Complete job' }} />
        <Stack.Screen name="review/[id]" options={{ title: 'Rate service' }} />
        <Stack.Screen name="edit-profile" options={{ title: 'Edit profile' }} />
        <Stack.Screen name="settings" options={{ title: 'Settings' }} />
        <Stack.Screen name="help" options={{ title: 'Help' }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function Layout() {
  return (
    <StoreProvider>
      <Routes />
    </StoreProvider>
  );
}
