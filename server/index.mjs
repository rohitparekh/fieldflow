import { createServer } from 'node:http';
import Anthropic from '@anthropic-ai/sdk';
import { analyze } from './analyze.mjs';

const hasKey = process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN;
const client = hasKey ? new Anthropic() : null;
const PORT = Number(process.env.PORT) || 8787;
const MAX_BYTES = 8 * 1024 * 1024;
// Only the local web preview may call from a browser; phones don't need CORS.
const ORIGIN = process.env.WEB_ORIGIN || 'http://localhost:8081';

createServer(async (req, res) => {
  const send = (status, data) => {
    res.writeHead(status, {
      'content-type': 'application/json',
      'access-control-allow-origin': ORIGIN,
      'access-control-allow-headers': 'content-type',
    });
    res.end(JSON.stringify(data));
  };

  if (req.method === 'OPTIONS') return send(204, {});
  if (req.method !== 'POST' || req.url !== '/analyze') return send(404, { error: 'Not found' });
  if (req.headers.origin && req.headers.origin !== ORIGIN) return send(403, { error: 'Origin not allowed' });

  try {
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > MAX_BYTES) return send(413, { error: 'Photo is too large' });
      chunks.push(chunk);
    }
    send(200, await analyze(JSON.parse(Buffer.concat(chunks).toString()), client));
  } catch (error) {
    console.error(error.message);
    send(400, { error: 'Could not analyze this request' });
  }
}).listen(PORT, () => console.log(`AI server on :${PORT} (${client ? 'Claude' : 'sample replies, no API key'})`));
