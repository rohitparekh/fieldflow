import { router } from 'expo-router';
import { Switch, Text, View } from 'react-native';
import { customerStatus, hasPending } from '../../lib/jobs';
import { useStore } from '../../lib/store';
import { Avatar, Button, colors, Empty, JobCard, Notice, Row, Screen, Stat, ui } from '../../lib/ui';

export default function Home() {
  const { user, jobs, online, setOnline } = useStore();
  if (!user) return null;
  const technician = user.role === 'technician';
  const mine = technician ? jobs : jobs.filter((j) => j.customerId === user.id);
  const statusOf = (j: (typeof jobs)[number]) => (technician ? j.status : customerStatus(j));
  const active = mine.filter((j) => statusOf(j) !== 'done');
  const rank = { high: 0, medium: 1, low: 2 };
  const next = technician ? [...active].sort((a, b) => rank[a.urgency] - rank[b.urgency])[0] : active[0];
  const pending = mine.filter(hasPending).length;

  return (
    <Screen top={4}>
      <View style={ui.line}>
        <Avatar name={user.name} />
        <View>
          <Text style={ui.muted}>Welcome,</Text>
          <Text style={ui.heading}>{user.name}</Text>
        </View>
      </View>

      <View style={ui.hero}>
        <Text style={{ color: '#fff', fontSize: 20, fontWeight: '700' }}>
          {technician ? `${active.length} open ${active.length === 1 ? 'job' : 'jobs'}` : 'Something broken at home?'}
        </Text>
        <Text style={{ color: '#DCE4FF', lineHeight: 20 }}>
          {technician ? 'Most urgent work is shown first.' : 'Send a photo and let AI prepare your request.'}
        </Text>
        {!technician && <Button title="Book a repair" icon="add-circle-outline" variant="outline" onPress={() => router.push('/new')} />}
      </View>

      {technician && (
        <View style={[ui.card, ui.between]}>
          <View>
            <Text style={ui.title}>Simulate offline</Text>
            <Text style={ui.muted}>{online ? 'You are online' : `${pending} waiting to sync`}</Text>
          </View>
          <Switch accessibilityLabel="Simulate offline" trackColor={{ true: colors.warn }} value={!online} onValueChange={(off) => setOnline(!off)} />
        </View>
      )}
      {technician && !online && <Notice>Offline. Updates are saved on this device and sent when you reconnect.</Notice>}

      <View style={ui.line}>
        <Stat label="Open" value={active.length} icon="time-outline" />
        <Stat label="Done" value={mine.length - active.length} icon="checkmark-done-outline" />
        {technician ? (
          <Stat label="Urgent" value={active.filter((j) => j.urgency === 'high').length} icon="alert-circle-outline" />
        ) : (
          <Stat label="Total" value={mine.length} icon="albums-outline" />
        )}
      </View>

      {!technician && <Row icon="grid-outline" title="Browse services" subtitle="AC, plumbing, electrical and more" onPress={() => router.push('/services')} />}

      <Text style={ui.title}>{technician ? 'Up next' : 'Active request'}</Text>
      {next ? (
        <JobCard job={next} status={statusOf(next)} pending={technician && hasPending(next)} onPress={() => router.push(`/job/${next.id}`)} />
      ) : (
        <Empty icon="checkmark-circle-outline" title="All clear" text="Nothing is waiting right now." />
      )}
    </Screen>
  );
}
