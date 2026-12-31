import { Link } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { useStore } from '../lib/store';
import { Button, Field, Notice, Screen, ui } from '../lib/ui';

export default function Login() {
  const { login, loginDemo } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  return (
    <Screen>
      <Text style={ui.display}>Welcome back</Text>
      <Text style={ui.muted}>Sign in to manage your repairs.</Text>
      <Field label="Email" icon="mail-outline" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="you@example.com" />
      <Field label="Password" icon="lock-closed-outline" value={password} onChangeText={setPassword} secureTextEntry placeholder="Your password" />
      <Link href="/forgot" style={[ui.link, { alignSelf: 'flex-end' }]}>Forgot password?</Link>
      {!!error && <Notice tone="danger">{error}</Notice>}
      <Button title="Sign in" disabled={!email || !password} onPress={async () => setError((await login(email, password)) ?? '')} />

      <Text style={[ui.muted, { textAlign: 'center', marginTop: 12 }]}>Just looking? Try a demo account</Text>
      <View style={ui.line}>
        <View style={{ flex: 1 }}><Button title="Customer" icon="person-outline" variant="outline" onPress={() => loginDemo('customer')} /></View>
        <View style={{ flex: 1 }}><Button title="Technician" icon="construct-outline" variant="outline" onPress={() => loginDemo('technician')} /></View>
      </View>
      <Text style={[ui.muted, { textAlign: 'center' }]}>New here? <Link href="/signup" style={ui.link}>Create an account</Link></Text>
    </Screen>
  );
}
