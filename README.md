# FieldFlow

A field service app for home repairs, built with React Native, Expo and TypeScript. Customers report a problem with a photo and a note, AI prepares the request, and technicians take the job from booked to done, even when offline.

## Screenshots

Taken from the web build at phone size, with demo data.

| Welcome | Sign in | Customer home |
|---|---|---|
| <img src="docs/screenshots/welcome.jpg" width="230" alt="Welcome"> | <img src="docs/screenshots/login.jpg" width="230" alt="Sign in"> | <img src="docs/screenshots/customer-home.jpg" width="230" alt="Customer home"> |

| New request with AI | Requests | Job progress |
|---|---|---|
| <img src="docs/screenshots/new-request.jpg" width="230" alt="New request"> | <img src="docs/screenshots/requests.jpg" width="230" alt="Requests"> | <img src="docs/screenshots/job-details.jpg" width="230" alt="Job details"> |

| Technician home |
|---|
| <img src="docs/screenshots/technician-home.jpg" width="230" alt="Technician home"> |

## AI request triage

Tap **Fill in with AI** and the app sends the photo and note to a small Node server, which calls the Claude API and gets back a structured suggestion: a short title, the service category and the urgency. The user can edit every field before submitting.

- Image and text input with a JSON schema output (`server/analyze.mjs`)
- The API key stays on the server and is never shipped in the app
- Manual entry still works if the AI is unreachable
- Unit tests cover input validation, reply parsing and refusals (`tests/analyze.test.ts`)

Without an API key the server returns keyword-based sample replies, and the app labels them as samples.

## Features

- Sign up, sign in, password reset and demo accounts
- Customer and technician roles
- Service catalog, repair requests with photos, visit address and time
- Job progress timeline, completion notes and photo, ratings
- Alerts with unread badge, search and filters, profile, settings and help
- Offline updates that queue and sync on reconnect

## Run

```bash
npm install
npm run server   # AI server
npm start        # press w for web, or scan the QR code with Expo Go
```

For live AI replies, start the server with `ANTHROPIC_API_KEY` set. It uses `claude-opus-5-6`, which requires 30-day data retention.

## Test

```bash
npm test
npm run typecheck
```

## Scope

This is a demo. Accounts and jobs are stored on one device, and offline mode is simulated with a switch. The AI server has no authentication and is meant for local development only.
