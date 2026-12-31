# FieldFlow: field service app

**Why:** portfolio app for a React Native contract role (customer self-service and field teams).

## Scope
- Customer: photo + note, AI fills in title/category/urgency (editable), submit, track status.
- Technician: job list, accept, move status, keep working while offline.
- Statuses: booked, accepted, on_the_way, working, done.
- AI: Claude API behind a small Node server. Sample reply (clearly labelled) when no key is set.
- One device, role switch. "Simulate offline" toggle; real two-device sync is not built.

## Not included
Payments, chat, maps, admin panel, real login.

## Plan
1. `src/lib/jobs.ts` rules, tests in `tests/jobs.test.ts`
2. `server/` analyze endpoint, tests in `tests/analyze.test.ts`
3. Screens under `src/app/`, data in `src/lib/store.tsx`
4. Web demo, typecheck, README
