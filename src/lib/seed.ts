import { User } from './auth';
import { advance, createJob, Draft, Job } from './jobs';

export const demoUsers: User[] = [
  { id: 'demo-customer', name: 'Priya Sharma', email: 'customer@demo.test', phone: '', role: 'customer', passwordHash: '' },
  { id: 'demo-tech', name: 'Arjun Patil', email: 'technician@demo.test', phone: '', role: 'technician', passwordHash: '' },
];

const HOUR = 3600_000;

function job(id: string, steps: number, hoursAgo: number, draft: Omit<Draft, 'customerId'>): Job {
  const start = Date.now() - hoursAgo * HOUR;
  let result = createJob({ ...draft, customerId: 'demo-customer' }, id, start);
  for (let i = 1; i <= steps; i++) result = advance(result, true, start + i * 600_000);
  return result;
}

export const demoJobs = (): Job[] => [
  job('demo-1', 0, 1, { title: 'Kitchen tap is leaking', note: 'Water drips all night.', category: 'Plumbing', urgency: 'medium', address: '12 Sample Road, Akola', visit: 'Today, afternoon' }),
  job('demo-2', 2, 4, { title: 'AC not cooling', note: 'Runs but the air is warm.', category: 'AC', urgency: 'high', address: '12 Sample Road, Akola', visit: 'Today, morning' }),
  { ...job('demo-3', 4, 50, { title: 'Washing machine drum stuck', note: 'Stops in the spin cycle.', category: 'Washing machine', urgency: 'medium', address: '12 Sample Road, Akola', visit: 'Tomorrow, evening' }), workNote: 'Replaced the drive belt and ran a test cycle.' },
];
