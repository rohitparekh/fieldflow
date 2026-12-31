import { router } from 'expo-router';
import { Text } from 'react-native';
import { CATEGORIES } from '../lib/jobs';
import { CATEGORY_ICON, Row, Screen, ui } from '../lib/ui';

const ABOUT: Record<string, string> = {
  AC: 'Cooling, leaks and servicing',
  Refrigerator: 'Cooling and compressor faults',
  'Washing machine': 'Drum, drain and spin problems',
  Electrical: 'Switches, wiring and power',
  Plumbing: 'Taps, pipes and blockages',
  Other: 'Anything else at home',
};

export default function Services() {
  return (
    <Screen top={4}>
      <Text style={ui.muted}>Pick a service to start a request.</Text>
      {CATEGORIES.map((category) => (
        <Row
          key={category}
          icon={CATEGORY_ICON[category]}
          title={category}
          subtitle={ABOUT[category]}
          onPress={() => router.push({ pathname: '/new', params: { category } })}
        />
      ))}
    </Screen>
  );
}
