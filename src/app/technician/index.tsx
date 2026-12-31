import { router } from 'expo-router';
import { Switch, Text, View } from 'react-native';
import { hasPending } from '../../lib/jobs';
import { useStore } from '../../lib/store';
import { JobCard, Screen, ui } from '../../lib/ui';

export default function TechnicianHome() {
  const { jobs, online, ready, setOnline } = useStore();
  const pending = jobs.filter(hasPending).length;
  return (
    <Screen>
      <View style={[ui.card, ui.row]}>
        <Text style={ui.title}>Simulate offline</Text>
        <Switch accessibilityLabel="Simulate offline" value={!online} onValueChange={(offline) => setOnline(!offline)} />
      </View>
      {!online && <Text style={ui.notice}>Offline. {pending} {pending === 1 ? 'job' : 'jobs'} waiting to sync.</Text>}
      {ready && jobs.length === 0 && <Text style={ui.muted}>No jobs yet. Create one as a customer.</Text>}
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          status={job.status}
          pending={hasPending(job)}
          onPress={() => router.push({ pathname: '/job/[id]', params: { id: job.id, role: 'technician' } })}
        />
      ))}
    </Screen>
  );
}
