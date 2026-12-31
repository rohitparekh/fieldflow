import { Stack } from 'expo-router';
import { StoreProvider } from '../lib/store';
import { colors } from '../lib/ui';

export default function Layout() {
  return (
    <StoreProvider>
      <Stack screenOptions={{ headerTintColor: colors.primary, headerTitleStyle: { color: colors.text } }}>
        <Stack.Screen name="index" options={{ title: 'FieldFlow' }} />
        <Stack.Screen name="customer/index" options={{ title: 'My requests' }} />
        <Stack.Screen name="customer/new" options={{ title: 'New request' }} />
        <Stack.Screen name="technician/index" options={{ title: 'Jobs' }} />
        <Stack.Screen name="job/[id]" options={{ title: 'Job details' }} />
      </Stack>
    </StoreProvider>
  );
}
