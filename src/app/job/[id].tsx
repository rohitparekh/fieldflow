import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Image, Text, View } from 'react-native';
import { customerStatus, hasPending, nextStatus, STATUS_LABEL, STATUSES } from '../../lib/jobs';
import { useStore } from '../../lib/store';
import { Button, CATEGORY_ICON, colors, Empty, Notice, Row, Screen, ui } from '../../lib/ui';

export default function JobDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user, jobs, advanceJob } = useStore();
  const technician = user?.role === 'technician';
  const job = jobs.find((j) => j.id === id && (technician || j.customerId === user?.id));
  if (!job) return <Screen><Empty icon="help-circle-outline" title="Job not found" text="It may belong to another account." /></Screen>;

  const status = technician ? job.status : customerStatus(job);
  const next = nextStatus(job.status);

  return (
    <Screen top={4}>
      {job.photoUri && <Image source={{ uri: job.photoUri }} style={ui.photo} />}
      <Text style={ui.display}>{job.title}</Text>
      <Row icon={CATEGORY_ICON[job.category]} title={job.category} subtitle={`${job.urgency[0].toUpperCase()}${job.urgency.slice(1)} urgency`} />
      <Row icon="location-outline" title={job.address} subtitle={`Visit: ${job.visit}`} />
      {!!job.note && <Row icon="chatbox-outline" title="Customer note" subtitle={job.note} />}

      <View style={ui.card}>
        <Text style={ui.title}>Progress</Text>
        {STATUSES.map((step, i) => {
          const reached = i <= STATUSES.indexOf(status);
          const at = job.times[step];
          return (
            <View key={step} style={ui.line}>
              <Ionicons name={reached ? 'checkmark-circle' : 'ellipse-outline'} size={22} color={reached ? colors.primary : colors.border} />
              <Text style={{ flex: 1, color: reached ? colors.text : colors.muted, fontWeight: reached ? '600' : '400' }}>{STATUS_LABEL[step]}</Text>
              {reached && at && <Text style={ui.muted}>{new Date(at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>}
            </View>
          );
        })}
      </View>

      {status === 'done' && !!job.workNote && (
        <View style={ui.card}>
          <Text style={ui.title}>Work done</Text>
          <Text style={ui.muted}>{job.workNote}</Text>
          {job.workPhotoUri && <Image source={{ uri: job.workPhotoUri }} style={ui.photo} />}
        </View>
      )}
      {!!job.rating && <Row icon="star" title={`Rated ${job.rating} out of 5`} subtitle={job.review || undefined} />}

      {technician && hasPending(job) && <Notice>Saved on this device. The customer sees it after you go online.</Notice>}
      {technician && next && (
        <Button
          title={next === 'done' ? 'Complete job' : `Mark as ${STATUS_LABEL[next].toLowerCase()}`}
          onPress={() => (next === 'done' ? router.push(`/complete/${job.id}`) : advanceJob(job.id))}
        />
      )}
      {!technician && status === 'done' && !job.rating && <Button title="Rate this service" icon="star-outline" onPress={() => router.push(`/review/${job.id}`)} />}
    </Screen>
  );
}
