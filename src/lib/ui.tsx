import { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Job, Status, STATUS_LABEL, Urgency } from './jobs';

export const colors = {
  bg: '#F4F6FB',
  card: '#FFFFFF',
  text: '#131A2B',
  muted: '#667085',
  primary: '#2F5BEA',
  border: '#E3E7F0',
  warn: '#B54708',
  warnBg: '#FFF4E5',
};

const URGENCY_COLOR: Record<Urgency, string> = { low: '#027A48', medium: '#B54708', high: '#B42318' };

export function Screen({ children }: { children: ReactNode }) {
  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={ui.screen} keyboardShouldPersistTaps="handled">
      {children}
    </ScrollView>
  );
}

export function Button({ title, onPress, secondary, disabled }: { title: string; onPress: () => void; secondary?: boolean; disabled?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [ui.button, secondary && ui.secondary, (pressed || disabled) && { opacity: 0.6 }]}
    >
      <Text style={[ui.buttonText, secondary && { color: colors.primary }]}>{title}</Text>
    </Pressable>
  );
}

export function JobCard({ job, status, onPress, pending }: { job: Job; status: Status; onPress: () => void; pending?: boolean }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={ui.card}>
      <View style={ui.row}>
        <Text style={ui.title}>{job.title}</Text>
        <Text style={ui.badge}>{STATUS_LABEL[status]}</Text>
      </View>
      <Text style={ui.muted}>
        {job.category} · <Text style={{ color: URGENCY_COLOR[job.urgency] }}>{job.urgency} urgency</Text>
      </Text>
      {pending && <Text style={{ color: colors.warn }}>Waiting to sync</Text>}
    </Pressable>
  );
}

export const ui = StyleSheet.create({
  screen: { padding: 16, gap: 12, width: '100%', maxWidth: 600, alignSelf: 'center' },
  card: { backgroundColor: colors.card, borderRadius: 14, padding: 14, gap: 6, borderWidth: 1, borderColor: colors.border },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  title: { fontSize: 16, fontWeight: '600', color: colors.text, flexShrink: 1 },
  heading: { fontSize: 24, fontWeight: '700', color: colors.text },
  muted: { color: colors.muted },
  badge: { backgroundColor: '#EAF0FF', color: colors.primary, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 99, fontSize: 12, fontWeight: '600', overflow: 'hidden' },
  button: { backgroundColor: colors.primary, borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: colors.primary },
  secondary: { backgroundColor: 'transparent' },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 15 },
  input: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 12, fontSize: 15, color: colors.text },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card, borderRadius: 99, paddingHorizontal: 12, paddingVertical: 8 },
  chipOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  notice: { backgroundColor: colors.warnBg, color: colors.warn, padding: 10, borderRadius: 10 },
  photo: { width: '100%', height: 180, borderRadius: 14, backgroundColor: colors.border },
});
