import { router, useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { alertsFor } from '../../lib/jobs';
import { useStore } from '../../lib/store';
import { Empty, Row, Screen } from '../../lib/ui';

export default function Alerts() {
  const { user, jobs, markSeen } = useStore();
  // Mark as read when leaving, so the badge clears after the list has been seen.
  useFocusEffect(useCallback(() => () => markSeen(), []));
  if (!user) return null;
  const alerts = alertsFor(jobs, user);

  return (
    <Screen top={4}>
      {alerts.length === 0 && <Empty icon="notifications-off-outline" title="No alerts yet" text="Job updates will appear here." />}
      {alerts.map((alert) => (
        <Row
          key={alert.id}
          icon="notifications-outline"
          title={alert.text}
          subtitle={`${alert.title} · ${new Date(alert.at).toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}`}
          onPress={() => router.push(`/job/${alert.jobId}`)}
        />
      ))}
    </Screen>
  );
}
