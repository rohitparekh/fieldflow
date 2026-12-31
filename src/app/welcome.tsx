import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { Button, IconTile, Row, Screen, ui } from '../lib/ui';

export default function Welcome() {
  return (
    <Screen top={72}>
      <IconTile name="construct" size={72} />
      <Text style={ui.display}>Home repairs,{'\n'}without the phone calls.</Text>
      <Text style={ui.muted}>Book a technician, send a photo and follow every step until the job is done.</Text>
      <View style={{ gap: 10, marginVertical: 8 }}>
        <Row icon="sparkles-outline" title="AI fills in your request" subtitle="From one photo and a short note" />
        <Row icon="navigate-outline" title="Live job status" subtitle="Booked to done" />
        <Row icon="cloud-offline-outline" title="Works offline" subtitle="Technicians keep working without signal" />
      </View>
      <Button title="Create account" onPress={() => router.push('/signup')} />
      <Button title="Sign in" variant="outline" onPress={() => router.push('/login')} />
    </Screen>
  );
}
