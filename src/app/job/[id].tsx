import { useLocalSearchParams } from 'expo-router';
import { Image, Text, View } from 'react-native';
import { customerStatus, hasPending, nextStatus, STATUS_LABEL, STATUSES } from '../../lib/jobs';
import { useStore } from '../../lib/store';
import { Button, colors, Screen, ui } from '../../lib/ui';

export default function JobDetails() {
  const { id, role } = useLocalSearchParams<{ id: string; role: string }>();
  const { jobs, ready, advanceJob } = useStore();
  const job = jobs.find((j) => j.id === id);
  if (!job) return <Screen><Text style={ui.muted}>{ready ? 'Job not found.' : 'Loading...'}</Text></Screen>;

  const technician = role === 'technician';
  const status = technician ? job.status : customerStatus(job);
  const next = nextStatus(job.status);

  return (
    <Screen>
      {job.photoUri && <Image source={{ uri: job.photoUri }} style={ui.photo} />}
      <Text style={ui.heading}>{job.title}</Text>
      <Text style={ui.muted}>{job.category} · {job.urgency} urgency</Text>
      {!!job.note && <Text style={ui.card}>{job.note}</Text>}

      <View style={ui.card}>
        {STATUSES.map((step, i) => {
          const reached = i <= STATUSES.indexOf(status);
          return (
            <Text key={step} style={{ color: reached ? colors.text : colors.muted, fontWeight: reached ? '600' : '400' }}>
              {reached ? '●' : '○'}  {STATUS_LABEL[step]}
            </Text>
          );
        })}
      </View>

      {technician && hasPending(job) && <Text style={ui.notice}>Saved on this device. The customer sees it after you go online.</Text>}
      {technician && next && <Button title={`Mark as ${STATUS_LABEL[next].toLowerCase()}`} onPress={() => advanceJob(job.id)} />}
    </Screen>
  );
}
