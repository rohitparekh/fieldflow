# FieldFlow design

- Roles: customer and technician. Accounts are local to the device.
- Statuses: booked, accepted, on_the_way, working, done. The customer sees only synced status.
- AI: Claude API behind a Node server; labelled sample reply when no key is set.
- Not included: payments, chat, maps, admin panel, server-side accounts, two-device sync.
