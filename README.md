# FieldFlow

A field service app built with React Native, Expo and TypeScript. Customers report a repair with a photo and note, AI fills in the request, and technicians move the job through to done, including while offline.

## Run

```bash
npm install
npm run server   # AI server
npm start        # app: press w for web, or scan the QR code with Expo Go
```

For real AI replies, start the server with `ANTHROPIC_API_KEY` set. Without it the app shows clearly labelled sample replies. The server uses `claude-opus-5-6`, which requires 30-day data retention.

The server is for local development: it has no login, so anyone on your network can reach it while it runs.

## Limits

Data stays on one device and you switch roles to see both sides. "Simulate offline" shows the queue-and-sync behaviour; syncing between two phones is not built.

## Test

```bash
npm test
npm run typecheck
```
