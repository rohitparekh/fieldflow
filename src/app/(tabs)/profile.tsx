import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { useStore } from '../../lib/store';
import { Avatar, Button, Row, Screen, ui } from '../../lib/ui';

export default function Profile() {
  const { user, logout } = useStore();
  if (!user) return null;
  return (
    <Screen top={4}>
      <View style={[ui.card, { alignItems: 'center' }]}>
        <Avatar name={user.name} size={84} />
        <Text style={ui.heading}>{user.name}</Text>
        <Text style={ui.muted}>{user.email}</Text>
        <Text style={[ui.muted, { textTransform: 'capitalize' }]}>{user.role}{user.phone ? ` · ${user.phone}` : ''}</Text>
      </View>
      <Row icon="create-outline" title="Edit profile" onPress={() => router.push('/edit-profile')} />
      <Row icon="settings-outline" title="Settings" onPress={() => router.push('/settings')} />
      <Row icon="help-circle-outline" title="Help and FAQ" onPress={() => router.push('/help')} />
      <Button title="Sign out" icon="log-out-outline" variant="danger" onPress={logout} />
    </Screen>
  );
}
