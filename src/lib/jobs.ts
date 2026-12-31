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
  note: string;
  title: string;
  category: string;
  urgency: Urgency;
  photoUri?: string;
};

export type Job = Draft & {
  id: string;
  createdAt: number;
  status: Status; // what the technician set
  syncedStatus: Status; // what the customer can see
};

export function createJob(draft: Draft, id: string, createdAt: number): Job {
  return { ...draft, id, createdAt, status: 'booked', syncedStatus: 'booked' };
}

export function nextStatus(status: Status): Status | null {
  return STATUSES[STATUSES.indexOf(status) + 1] ?? null;
}

export function advance(job: Job, online: boolean): Job {
  const status = nextStatus(job.status);
  if (!status) return job;
  return { ...job, status, syncedStatus: online ? status : job.syncedStatus };
}

export const sync = (job: Job): Job => ({ ...job, syncedStatus: job.status });
export const hasPending = (job: Job) => job.status !== job.syncedStatus;
export const customerStatus = (job: Job) => job.syncedStatus;
