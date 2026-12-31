import { Ionicons } from '@expo/vector-icons';
import { ComponentProps, ReactNode, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { Job, Status, STATUS_LABEL, STATUSES, Urgency } from './jobs';

export type IconName = ComponentProps<typeof Ionicons>['name'];

export const colors = {
  bg: '#F5F7FB',
  card: '#FFFFFF',
  text: '#0F172A',
  muted: '#64748B',
  primary: '#2447D8',
  primarySoft: '#E9EEFF',
  border: '#E4E8F1',
  success: '#067647',
  successSoft: '#E7F8EF',
  warn: '#B54708',
  warnSoft: '#FFF4E5',
  danger: '#B42318',
  dangerSoft: '#FEECEB',
};

export const CATEGORY_ICON: Record<string, IconName> = {
  AC: 'snow-outline',
  Refrigerator: 'cube-outline',
  'Washing machine': 'shirt-outline',
  Electrical: 'flash-outline',
  Plumbing: 'water-outline',
  Other: 'construct-outline',
};

const URGENCY_TONE: Record<Urgency, [string, string]> = {
  low: [colors.success, colors.successSoft],
  medium: [colors.warn, colors.warnSoft],
  high: [colors.danger, colors.dangerSoft],
};

export function Screen({ children, top }: { children: ReactNode; top?: number }) {
  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={[ui.screen, top !== undefined && { paddingTop: top }]} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export function Button({ title, onPress, icon, variant = 'primary', disabled }: {
  title: string; onPress: () => void; icon?: IconName; variant?: 'primary' | 'outline' | 'danger'; disabled?: boolean;
}) {
  const tint = variant === 'primary' ? '#fff' : variant === 'danger' ? colors.danger : colors.primary;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [ui.button, variant !== 'primary' && ui.outline, variant === 'danger' && { borderColor: colors.danger }, { opacity: disabled ? 0.45 : pressed ? 0.8 : 1 }]}
    >
      {icon && <Ionicons name={icon} size={18} color={tint} />}
      <Text style={[ui.buttonText, { color: tint }]}>{title}</Text>
    </Pressable>
  );
}

export function Field({ label, icon, secureTextEntry, multiline, ...props }: TextInputProps & { label: string; icon?: IconName }) {
  const [hidden, setHidden] = useState(true);
  return (
    <View style={{ gap: 6 }}>
      <Text style={ui.label}>{label}</Text>
      <View style={[ui.field, multiline && { alignItems: 'flex-start' }]}>
        {icon && <Ionicons name={icon} size={18} color={colors.muted} />}
        <TextInput
          accessibilityLabel={label}
          placeholderTextColor="#94A3B8"
          secureTextEntry={secureTextEntry && hidden}
          multiline={multiline}
          style={[ui.input, multiline && { minHeight: 88, textAlignVertical: 'top' }]}
          {...props}
        />
        {secureTextEntry && (
          <Pressable accessibilityRole="button" accessibilityLabel={hidden ? 'Show password' : 'Hide password'} onPress={() => setHidden(!hidden)}>
            <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={18} color={colors.muted} />
          </Pressable>
        )}
      </View>
    </View>
  );
}

export function Chips<T extends string>({ options, value, onChange }: { options: readonly T[]; value: string; onChange: (v: T) => void }) {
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
          <Text style={{ color: option === value ? '#fff' : colors.text, fontWeight: '500', textTransform: 'capitalize' }}>{option}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export function Notice({ children, tone = 'warn' }: { children: ReactNode; tone?: 'warn' | 'danger' | 'success' }) {
  const [color, background] = tone === 'danger' ? [colors.danger, colors.dangerSoft] : tone === 'success' ? [colors.success, colors.successSoft] : [colors.warn, colors.warnSoft];
  return (
    <View accessibilityLiveRegion="polite" style={{ backgroundColor: background, borderRadius: 12, padding: 12 }}>
      <Text style={{ color, lineHeight: 20 }}>{children}</Text>
    </View>
  );
}

export function IconTile({ name, size = 44 }: { name: IconName; size?: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 3.2, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
      <Ionicons name={name} size={size / 2} color={colors.primary} />
    </View>
  );
}

export function Avatar({ name, size = 48 }: { name: string; size?: number }) {
  const initials = name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase();
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: '#fff', fontWeight: '700', fontSize: size / 2.8 }}>{initials}</Text>
    </View>
  );
}

export function Row({ icon, title, subtitle, onPress, right }: { icon: IconName; title: string; subtitle?: string; onPress?: () => void; right?: ReactNode }) {
  return (
    <Pressable accessibilityRole={onPress ? 'button' : undefined} disabled={!onPress} onPress={onPress} style={[ui.card, ui.line]}>
      <IconTile name={icon} size={40} />
      <View style={{ flex: 1 }}>
        <Text style={ui.title}>{title}</Text>
        {!!subtitle && <Text style={ui.muted}>{subtitle}</Text>}
      </View>
      {right ?? (onPress && <Ionicons name="chevron-forward" size={18} color={colors.muted} />)}
    </Pressable>
  );
}

export function Stat({ label, value, icon }: { label: string; value: number | string; icon: IconName }) {
  return (
    <View style={[ui.card, { flex: 1 }]}>
      <Ionicons name={icon} size={20} color={colors.primary} />
      <Text style={ui.heading}>{value}</Text>
      <Text style={ui.muted}>{label}</Text>
    </View>
  );
}

export function Empty({ icon, title, text }: { icon: IconName; title: string; text: string }) {
  return (
    <View style={{ alignItems: 'center', gap: 8, paddingVertical: 40 }}>
      <IconTile name={icon} size={64} />
      <Text style={ui.title}>{title}</Text>
      <Text style={[ui.muted, { textAlign: 'center' }]}>{text}</Text>
    </View>
  );
}

export function JobCard({ job, status, onPress, pending }: { job: Job; status: Status; onPress: () => void; pending?: boolean }) {
  const [color, background] = URGENCY_TONE[job.urgency];
  const progress = ((STATUSES.indexOf(status) + 1) / STATUSES.length) * 100;
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [ui.card, { opacity: pressed ? 0.85 : 1 }]}>
      <View style={ui.line}>
        <IconTile name={CATEGORY_ICON[job.category] ?? 'construct-outline'} />
        <View style={{ flex: 1 }}>
          <Text style={ui.title} numberOfLines={1}>{job.title}</Text>
          <Text style={ui.muted} numberOfLines={1}>{job.visit} · {job.address}</Text>
        </View>
      </View>
      <View style={ui.track}><View style={[ui.fill, { width: `${progress}%` }]} /></View>
      <View style={ui.between}>
        <Text style={[ui.badge, { color: colors.primary, backgroundColor: colors.primarySoft }]}>{STATUS_LABEL[status]}</Text>
        <Text style={[ui.badge, { color, backgroundColor: background, textTransform: 'capitalize' }]}>{job.urgency}</Text>
      </View>
      {pending && <Text style={{ color: colors.warn, fontWeight: '500' }}>Waiting to sync</Text>}
    </Pressable>
  );
}

export const ui = StyleSheet.create({
  screen: { padding: 20, paddingBottom: 40, gap: 14, width: '100%', maxWidth: 560, alignSelf: 'center' },
  card: { backgroundColor: colors.card, borderRadius: 18, padding: 16, gap: 10, borderWidth: 1, borderColor: colors.border },
  line: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  display: { fontSize: 30, fontWeight: '800', color: colors.text, letterSpacing: -0.5 },
  heading: { fontSize: 22, fontWeight: '700', color: colors.text },
  title: { fontSize: 16, fontWeight: '600', color: colors.text },
  label: { fontSize: 13, fontWeight: '600', color: colors.text },
  muted: { color: colors.muted, lineHeight: 20 },
  link: { color: colors.primary, fontWeight: '600' },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 99, fontSize: 12, fontWeight: '600', overflow: 'hidden' },
  button: { flexDirection: 'row', gap: 8, backgroundColor: colors.primary, borderRadius: 14, minHeight: 50, paddingHorizontal: 16, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.primary },
  outline: { backgroundColor: colors.card, borderColor: colors.border },
  buttonText: { fontWeight: '700', fontSize: 15 },
  field: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 14, paddingHorizontal: 14 },
  input: { flex: 1, paddingVertical: 14, fontSize: 15, color: colors.text },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card, borderRadius: 99, paddingHorizontal: 14, paddingVertical: 9 },
  chipOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  track: { height: 6, borderRadius: 3, backgroundColor: colors.border, overflow: 'hidden' },
  fill: { height: 6, backgroundColor: colors.primary },
  hero: { backgroundColor: colors.primary, borderRadius: 22, padding: 20, gap: 8 },
  photo: { width: '100%', height: 190, borderRadius: 18, backgroundColor: colors.border },
});
