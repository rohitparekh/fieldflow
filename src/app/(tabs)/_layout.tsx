import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router/js-tabs';
import { alertsFor } from '../../lib/jobs';
import { useStore } from '../../lib/store';
import { colors, IconName } from '../../lib/ui';

const icon = (name: IconName) => ({ color, size }: { color: any; size: number }) => <Ionicons name={name} color={color} size={size} />;

export default function TabsLayout() {
  const { user, jobs, seenAt } = useStore();
  const unread = user ? alertsFor(jobs, user).filter((a) => a.at > (seenAt[user.id] ?? 0)).length : 0;
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        headerStyle: { backgroundColor: colors.bg },
        headerShadowVisible: false,
        headerTitleStyle: { color: colors.text, fontWeight: '800', fontSize: 20 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: icon('home-outline') }} />
      <Tabs.Screen name="jobs" options={{ title: user?.role === 'technician' ? 'Jobs' : 'Requests', tabBarIcon: icon('clipboard-outline') }} />
      <Tabs.Screen name="alerts" options={{ title: 'Alerts', tabBarIcon: icon('notifications-outline'), tabBarBadge: unread || undefined }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: icon('person-outline') }} />
    </Tabs>
  );
}
