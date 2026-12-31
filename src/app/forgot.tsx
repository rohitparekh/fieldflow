import { router } from 'expo-router';
import { useState } from 'react';
import { Text } from 'react-native';
import { useStore } from '../lib/store';
import { Button, Field, Notice, Screen, ui } from '../lib/ui';

export default function Forgot() {
  const { resetPassword } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  return (
    <Screen>
      <Text style={ui.display}>Reset password</Text>
      <Text style={ui.muted}>This demo has no email service, so you can set a new password for an account on this device.</Text>
      <Field label="Email" icon="mail-outline" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <Field label="New password" icon="lock-closed-outline" value={password} onChangeText={setPassword} secureTextEntry />
      {!!error && <Notice tone="danger">{error}</Notice>}
      {done && <Notice tone="success">Password updated. You can sign in now.</Notice>}
      {done ? (
        <Button title="Back to sign in" onPress={() => router.back()} />
      ) : (
        <Button
          title="Update password"
          disabled={!email || !password}
          onPress={async () => {
            const message = await resetPassword(email, password);
            setError(message ?? '');
            setDone(!message);
          }}
        />
      )}
    </Screen>
  );
}
