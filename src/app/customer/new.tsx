import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Image, Pressable, Text, TextInput, View } from 'react-native';
import { suggest, Suggestion } from '../../lib/ai';
import { CATEGORIES, URGENCIES, Urgency } from '../../lib/jobs';
import { useStore } from '../../lib/store';
import { Button, Screen, ui } from '../../lib/ui';

function Chips<T extends string>({ options, value, onChange }: { options: readonly T[]; value: string; onChange: (v: T) => void }) {
  return (
    <View style={ui.chips}>
      {options.map((option) => (
        <Pressable
          key={option}
          accessibilityRole="button"
          accessibilityState={{ selected: option === value }}
          onPress={() => onChange(option)}
          style={[ui.chip, option === value && ui.chipOn]}
        >
          <Text style={{ color: option === value ? '#fff' : undefined }}>{option}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export default function NewRequest() {
  const { addJob } = useStore();
  const [note, setNote] = useState('');
  const [photo, setPhoto] = useState<ImagePicker.ImagePickerAsset>();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Other');
  const [urgency, setUrgency] = useState<Urgency>('medium');
  const [source, setSource] = useState<Suggestion['source']>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function pick(fromCamera: boolean) {
    setError('');
    if (fromCamera && !(await ImagePicker.requestCameraPermissionsAsync()).granted) {
      return setError('Camera permission is needed to take a photo.');
    }
    const launch = fromCamera ? ImagePicker.launchCameraAsync : ImagePicker.launchImageLibraryAsync;
    const result = await launch({ mediaTypes: ['images'], quality: 0.4, base64: true });
    if (!result.canceled) setPhoto(result.assets[0]);
  }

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

  function submit() {
    addJob({ note: note.trim(), title: title.trim(), category, urgency, photoUri: photo?.uri });
    router.back();
  }

  return (
    <Screen>
      {photo && <Image source={{ uri: photo.uri }} style={ui.photo} />}
      <Button title="Take photo" secondary onPress={() => pick(true)} />
      <Button title="Choose from library" secondary onPress={() => pick(false)} />
      <TextInput
        style={[ui.input, { minHeight: 90, textAlignVertical: 'top' }]}
        multiline
        placeholder="What is wrong? e.g. AC is leaking water"
        value={note}
        onChangeText={setNote}
      />
      <Button title="Fill in with AI" disabled={busy || (!note.trim() && !photo)} onPress={analyze} />
      {busy && <ActivityIndicator />}
      {!!error && <Text style={ui.notice}>{error}</Text>}
      {source === 'sample' && <Text style={ui.notice}>Sample reply: no API key is set on the server, so this is not real AI.</Text>}

      <Text style={ui.title}>Details (you can edit)</Text>
      <TextInput style={ui.input} placeholder="Short title" value={title} onChangeText={setTitle} />
      <Chips options={CATEGORIES} value={category} onChange={setCategory} />
      <Chips options={URGENCIES} value={urgency} onChange={setUrgency} />
      <Button title="Submit request" disabled={busy || !title.trim()} onPress={submit} />
    </Screen>
  );
}
