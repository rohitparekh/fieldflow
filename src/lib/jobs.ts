export const STATUSES = ['booked', 'accepted', 'on_the_way', 'working', 'done'] as const;
export type Status = (typeof STATUSES)[number];

export const CATEGORIES = ['AC', 'Refrigerator', 'Washing machine', 'Electrical', 'Plumbing', 'Other'];
export const URGENCIES = ['low', 'medium', 'high'] as const;
export type Urgency = (typeof URGENCIES)[number];

export const STATUS_LABEL: Record<Status, string> = {
  booked: 'Booked',
  accepted: 'Accepted',
  on_the_way: 'On the way',
  working: 'Working',
  done: 'Done',
};

export type Draft = {
  customerId: string;
  note: string;
  title: string;
  category: string;
  urgency: Urgency;
  address: string;
  visit: string;
  photoUri?: string;
};

export type Job = Draft & {
  id: string;
  createdAt: number;
  status: Status; // what the technician set
  syncedStatus: Status; // what the customer can see
  times: Partial<Record<Status, number>>;
  workNote?: string;
  workPhotoUri?: string;
  rating?: number;
  review?: string;
};

export function createJob(draft: Draft, id: string, now: number): Job {
  return { ...draft, id, createdAt: now, status: 'booked', syncedStatus: 'booked', times: { booked: now } };
}

export function nextStatus(status: Status): Status | null {
  return STATUSES[STATUSES.indexOf(status) + 1] ?? null;
}

export function advance(job: Job, online: boolean, now: number): Job {
  const status = nextStatus(job.status);
  if (!status) return job;
  return {
    ...job,
    status,
    syncedStatus: online ? status : job.syncedStatus,
    times: { ...job.times, [status]: now },
  };
}

export const sync = (job: Job): Job => ({ ...job, syncedStatus: job.status });
export const hasPending = (job: Job) => job.status !== job.syncedStatus;
export const customerStatus = (job: Job) => job.syncedStatus;

export type Alert = { id: string; jobId: string; title: string; text: string; at: number };

/** Customers hear about synced progress; technicians hear about new bookings and ratings. */
export function alertsFor(jobs: Job[], user: { id: string; role: 'customer' | 'technician' }): Alert[] {
  const alerts: Alert[] = [];
  for (const job of jobs) {
    const add = (key: string, text: string, at: number) =>
      alerts.push({ id: `${job.id}-${key}`, jobId: job.id, title: job.title, text, at });
    if (user.role === 'customer') {
      if (job.customerId !== user.id) continue;
      for (const status of STATUSES.slice(0, STATUSES.indexOf(job.syncedStatus) + 1)) {
        add(status, `Status: ${STATUS_LABEL[status]}`, job.times[status] ?? job.createdAt);
      }
    } else {
      add('new', `New ${job.urgency} urgency ${job.category} request`, job.createdAt);
      if (job.rating) add('rating', `Customer rated this ${job.rating}/5`, job.times.done ?? job.createdAt);
    }
  }
  return alerts.sort((a, b) => b.at - a.at);
}
