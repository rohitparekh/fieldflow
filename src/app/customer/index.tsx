import { router } from 'expo-router';
import { Text } from 'react-native';
import { customerStatus } from '../../lib/jobs';
import { useStore } from '../../lib/store';
import { Button, JobCard, Screen, ui } from '../../lib/ui';

export default function CustomerHome() {
  const { jobs, ready } = useStore();
  return (
    <Screen>
      <Button title="New repair request" onPress={() => router.push('/customer/new')} />
      {ready && jobs.length === 0 && <Text style={ui.muted}>No requests yet.</Text>}
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          status={customerStatus(job)}
          onPress={() => router.push({ pathname: '/job/[id]', params: { id: job.id, role: 'customer' } })}
        />
      ))}
    </Screen>
  );
}
