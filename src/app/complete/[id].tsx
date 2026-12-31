import { ImagePickerAsset } from 'expo-image-picker';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Text } from 'react-native';
import { PhotoInput } from '../../lib/photo';
import { useStore } from '../../lib/store';
import { Button, Field, Screen, ui } from '../../lib/ui';

export default function CompleteJob() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user, jobs, completeJob } = useStore();
  const [note, setNote] = useState('');
  const [photo, setPhoto] = useState<ImagePickerAsset>();
  const job = jobs.find((j) => j.id === id);
  if (user?.role !== 'technician' || job?.status !== 'working') return null;

  return (
    <Screen top={4}>
      <Text style={ui.heading}>{job.title}</Text>
      <Text style={ui.muted}>Record what you did before closing the job.</Text>
      <Field label="Work notes" multiline value={note} onChangeText={setNote} placeholder="Parts replaced, checks done" />
      <Text style={ui.label}>Photo of finished work (optional)</Text>
      <PhotoInput photo={photo} onChange={setPhoto} />
      <Button
        title="Mark job done"
        icon="checkmark-done-outline"
        disabled={!note.trim()}
        onPress={() => {
          router.back();
          completeJob(job.id, note.trim(), photo?.uri);
        }}
      />
    </Screen>
  );
}
