import { router } from 'expo-router';
import { Text } from 'react-native';
import { Button, Screen, ui } from '../lib/ui';

export default function Home() {
  return (
    <Screen>
      <Text style={ui.heading}>Repairs, tracked from booking to done</Text>
      <Text style={ui.muted}>Choose a role to explore the app.</Text>
      <Button title="I'm a customer" onPress={() => router.push('/customer')} />
      <Button title="I'm a technician" secondary onPress={() => router.push('/technician')} />
    </Screen>
  );
}
