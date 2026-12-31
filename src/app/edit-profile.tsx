import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { useStore } from '../lib/store';
import { Avatar, Button, Field, Screen } from '../lib/ui';

export default function EditProfile() {
  const { user, updateProfile } = useStore();
  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  return (
    <Screen>
      <View style={{ alignItems: 'center' }}><Avatar name={name || '?'} size={84} /></View>
      <Field label="Full name" icon="person-outline" value={name} onChangeText={setName} />
      <Field label="Phone" icon="call-outline" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      <Button title="Save changes" disabled={!name.trim()} onPress={() => { updateProfile(name.trim(), phone.trim()); router.back(); }} />
    </Screen>
  );
}
