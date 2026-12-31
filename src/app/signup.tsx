import { useState } from 'react';
import { Text } from 'react-native';
import { useStore } from '../lib/store';
import { Button, Chips, Field, Notice, Screen, ui } from '../lib/ui';

export default function Signup() {
  const { signup } = useStore();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [role, setRole] = useState<'customer' | 'technician'>('customer');
  const [error, setError] = useState('');
  const set = (key: keyof typeof form) => (value: string) => setForm({ ...form, [key]: value });

  return (
    <Screen>
      <Text style={ui.display}>Create account</Text>
      <Text style={ui.muted}>Demo app: your account is stored only on this device.</Text>
      <Text style={ui.label}>I am a</Text>
      <Chips options={['customer', 'technician'] as const} value={role} onChange={setRole} />
      <Field label="Full name" icon="person-outline" value={form.name} onChangeText={set('name')} placeholder="Your name" />
      <Field label="Email" icon="mail-outline" value={form.email} onChangeText={set('email')} autoCapitalize="none" keyboardType="email-address" placeholder="you@example.com" />
      <Field label="Phone (optional)" icon="call-outline" value={form.phone} onChangeText={set('phone')} keyboardType="phone-pad" placeholder="Phone number" />
      <Field label="Password" icon="lock-closed-outline" value={form.password} onChangeText={set('password')} secureTextEntry placeholder="At least 8 characters" />
      {!!error && <Notice tone="danger">{error}</Notice>}
      <Button title="Create account" onPress={async () => setError((await signup({ ...form, role })) ?? '')} />
    </Screen>
  );
}
