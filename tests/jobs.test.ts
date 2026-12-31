import { describe, expect, it } from 'vitest';
import { advance, alertsFor, createJob, customerStatus, hasPending, nextStatus, sync } from '../src/lib/jobs';

const draft = { customerId: 'c1', note: 'AC not cooling', title: 'AC not cooling', category: 'AC', urgency: 'high' as const, address: 'Akola', visit: 'Today' };
const job = () => createJob(draft, 'a', 1);

describe('jobs', () => {
  it('starts booked and synced', () => {
    expect(job().status).toBe('booked');
    expect(hasPending(job())).toBe(false);
  });
  it('online updates reach the customer at once', () => {
    const next = advance(job(), true, 2);
    expect(customerStatus(next)).toBe('accepted');
    expect(next.times.accepted).toBe(2);
  });
  it('offline updates stay pending until sync', () => {
    const next = advance(advance(job(), false, 2), false, 3);
    expect(next.status).toBe('on_the_way');
    expect(customerStatus(next)).toBe('booked');
    expect(customerStatus(sync(next))).toBe('on_the_way');
  });
  it('stops at done', () => {
    let next = job();
    for (let i = 0; i < 10; i++) next = advance(next, true, i);
    expect(next.status).toBe('done');
    expect(nextStatus('done')).toBeNull();
  });
  it('alerts a customer only about their own synced progress', () => {
    const offline = advance(job(), false, 2);
    expect(alertsFor([offline], { id: 'c1', role: 'customer' })).toHaveLength(1);
    expect(alertsFor([sync(offline)], { id: 'c1', role: 'customer' })).toHaveLength(2);
    expect(alertsFor([offline], { id: 'other', role: 'customer' })).toHaveLength(0);
  });
});
