import { router } from 'expo-router';
import { useState } from 'react';
import { customerStatus, hasPending } from '../../lib/jobs';
import { useStore } from '../../lib/store';
import { Chips, Empty, Field, JobCard, Screen } from '../../lib/ui';

const FILTERS = ['all', 'open', 'done'] as const;

export default function Jobs() {
  const { user, jobs } = useStore();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('all');
  const [query, setQuery] = useState('');
  if (!user) return null;
  const technician = user.role === 'technician';

  const shown = jobs.filter((job) => {
    if (!technician && job.customerId !== user.id) return false;
    const done = (technician ? job.status : customerStatus(job)) === 'done';
    if (filter !== 'all' && done !== (filter === 'done')) return false;
    return `${job.title} ${job.category}`.toLowerCase().includes(query.trim().toLowerCase());
  });

  return (
    <Screen top={4}>
      <Field label="Search" icon="search-outline" value={query} onChangeText={setQuery} placeholder="Title or category" />
      <Chips options={FILTERS} value={filter} onChange={setFilter} />
      {shown.length === 0 && <Empty icon="clipboard-outline" title="Nothing here" text="Try another filter or search." />}
      {shown.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          status={technician ? job.status : customerStatus(job)}
          pending={technician && hasPending(job)}
          onPress={() => router.push(`/job/${job.id}`)}
        />
      ))}
    </Screen>
  );
}
