import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Image, View } from 'react-native';
import { Button, Notice, ui } from './ui';

export function PhotoInput({ photo, onChange }: { photo?: ImagePicker.ImagePickerAsset; onChange: (p: ImagePicker.ImagePickerAsset) => void }) {
  const [error, setError] = useState('');

  async function pick(fromCamera: boolean) {
    setError('');
    if (fromCamera && !(await ImagePicker.requestCameraPermissionsAsync()).granted) {
      return setError('Camera permission is needed to take a photo.');
    }
    const launch = fromCamera ? ImagePicker.launchCameraAsync : ImagePicker.launchImageLibraryAsync;
    const result = await launch({ mediaTypes: ['images'], quality: 0.4, base64: true });
    if (!result.canceled) onChange(result.assets[0]);
  }

  return (
    <View style={{ gap: 10 }}>
      {photo && <Image source={{ uri: photo.uri }} style={ui.photo} />}
      <View style={ui.line}>
        <View style={{ flex: 1 }}><Button title="Camera" icon="camera-outline" variant="outline" onPress={() => pick(true)} /></View>
        <View style={{ flex: 1 }}><Button title="Gallery" icon="images-outline" variant="outline" onPress={() => pick(false)} /></View>
      </View>
      {!!error && <Notice tone="danger">{error}</Notice>}
    </View>
  );
}
