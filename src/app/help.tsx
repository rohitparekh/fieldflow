import { useState } from 'react';
import { Pressable, Text } from 'react-native';
import { Screen, ui } from '../lib/ui';

const FAQ = [
  ['How does AI fill in my request?', 'Your photo and note go to our server, which suggests a title, service and urgency. You can change all of them.'],
  ['What happens without internet?', 'Technician updates are saved on the device and sent after reconnecting. In this demo the offline state is simulated.'],
  ['Where is my data stored?', 'On this device. Photos and notes are sent to the AI server only when you tap Fill in with AI.'],
  ['Can I change a request?', 'Not yet. Create a new request if the details are wrong.'],
];

export default function Help() {
  const [open, setOpen] = useState(0);
  return (
    <Screen top={4}>
      {FAQ.map(([question, answer], i) => (
        <Pressable key={question} accessibilityRole="button" accessibilityState={{ expanded: open === i }} onPress={() => setOpen(open === i ? -1 : i)} style={ui.card}>
          <Text style={ui.title}>{question}</Text>
          {open === i && <Text style={ui.muted}>{answer}</Text>}
        </Pressable>
      ))}
    </Screen>
  );
}
