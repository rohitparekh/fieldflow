import { ImagePickerAsset } from 'expo-image-picker';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Text } from 'react-native';
import { suggest, Suggestion } from '../lib/ai';
import { CATEGORIES, URGENCIES, Urgency } from '../lib/jobs';
import { PhotoInput } from '../lib/photo';
import { useStore } from '../lib/store';
import { Button, Chips, Field, Notice, Screen, ui } from '../lib/ui';

const VISITS = ['Today', 'Tomorrow', 'This week'] as const;

export default function NewRequest() {
  const { user, addJob } = useStore();
  const params = useLocalSearchParams<{ category?: string }>();
  const [note, setNote] = useState('');
  const [photo, setPhoto] = useState<ImagePickerAsset>();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(params.category ?? 'Other');
  const [urgency, setUrgency] = useState<Urgency>('medium');
  const [address, setAddress] = useState('');
  const [visit, setVisit] = useState<string>('Today');
  const [source, setSource] = useState<Suggestion['source']>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  if (!user) return null;

  async function analyze() {
    setBusy(true);
    setError('');
    try {
      const image = photo?.base64 ? { data: photo.base64, mediaType: photo.mimeType ?? 'image/jpeg' } : undefined;
      const result = await suggest(note, image);
      setTitle(result.title);
      setCategory(result.category);
      setUrgency(result.urgency);
      setSource(result.source);
    } catch {
      setError('AI is unavailable. Fill in the details yourself.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen top={4}>
      <Text style={ui.heading}>1. Show the problem</Text>
      <PhotoInput photo={photo} onChange={setPhoto} />
      <Field label="What is wrong?" multiline value={note} onChangeText={setNote} placeholder="e.g. AC is leaking water" />
      <Button title="Fill in with AI" icon="sparkles-outline" disabled={busy || (!note.trim() && !photo)} onPress={analyze} />
      {busy && <ActivityIndicator />}
      {!!error && <Notice tone="danger">{error}</Notice>}
      {source === 'sample' && <Notice>Sample reply: no API key is set on the server, so this is not real AI.</Notice>}

      <Text style={ui.heading}>2. Check the details</Text>
      <Field label="Title" value={title} onChangeText={setTitle} placeholder="Short title" />
      <Text style={ui.label}>Service</Text>
      <Chips options={CATEGORIES} value={category} onChange={setCategory} />
      <Text style={ui.label}>Urgency</Text>
      <Chips options={URGENCIES} value={urgency} onChange={setUrgency} />

      <Text style={ui.heading}>3. Plan the visit</Text>
      <Field label="Address" icon="location-outline" value={address} onChangeText={setAddress} placeholder="House, street, city" />
      <Chips options={VISITS} value={visit} onChange={setVisit} />
      <Button
        title="Submit request"
        disabled={busy || !title.trim() || !address.trim()}
        onPress={() => {
          addJob({ customerId: user.id, note: note.trim(), title: title.trim(), category, urgency, address: address.trim(), visit, photoUri: photo?.uri });
          router.dismissTo('/jobs');
        }}
      />
    </Screen>
  );
}
