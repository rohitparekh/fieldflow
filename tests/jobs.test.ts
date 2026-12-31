import { describe, expect, it } from 'vitest';
import { advance, createJob, customerStatus, hasPending, nextStatus, sync } from '../src/lib/jobs';

const draft = { note: 'AC not cooling', title: 'AC not cooling', category: 'AC', urgency: 'high' as const };

describe('jobs', () => {
  it('starts booked and synced', () => {
    const job = createJob(draft, 'a', 1);
    expect(job.status).toBe('booked');
    expect(customerStatus(job)).toBe('booked');
    expect(hasPending(job)).toBe(false);
  });
  it('online updates reach the customer at once', () => {
    const job = advance(createJob(draft, 'a', 1), true);
    expect(job.status).toBe('accepted');
    expect(customerStatus(job)).toBe('accepted');
  });
  it('offline updates stay pending until sync', () => {
    const job = advance(advance(createJob(draft, 'a', 1), false), false);
    expect(job.status).toBe('on_the_way');
    expect(customerStatus(job)).toBe('booked');
    expect(hasPending(job)).toBe(true);
    expect(customerStatus(sync(job))).toBe('on_the_way');
  });
  it('stops at done', () => {
    let job = createJob(draft, 'a', 1);
    for (let i = 0; i < 10; i++) job = advance(job, true);
    expect(job.status).toBe('done');
    expect(nextStatus('done')).toBeNull();
  });
});
