import Constants from 'expo-constants';
import { useState } from 'react';
import { Switch, Text } from 'react-native';
import { useStore } from '../lib/store';
import { Button, Notice, Row, Screen, ui } from '../lib/ui';

export default function Settings() {
  const { online, setOnline, resetData } = useStore();
  const [confirm, setConfirm] = useState(false);
  return (
    <Screen top={4}>
      <Row
        icon="cloud-offline-outline"
        title="Simulate offline"
        subtitle="Queue technician updates"
        right={<Switch accessibilityLabel="Simulate offline" value={!online} onValueChange={(off) => setOnline(!off)} />}
      />
      <Row icon="information-circle-outline" title="App version" subtitle={Constants.expoConfig?.version} />
      <Text style={ui.title}>Data</Text>
      {confirm && <Notice tone="danger">This removes all accounts and jobs on this device.</Notice>}
      <Button title={confirm ? 'Yes, reset everything' : 'Reset demo data'} variant="danger" onPress={() => (confirm ? resetData() : setConfirm(true))} />
      {confirm && <Button title="Cancel" variant="outline" onPress={() => setConfirm(false)} />}
    </Screen>
  );
}
