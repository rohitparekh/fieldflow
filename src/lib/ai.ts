import Constants from 'expo-constants';
import { Urgency } from './jobs';

// On a phone, the server runs on the same computer as the Expo dev server.
const host = Constants.expoConfig?.hostUri?.split(':')[0] ?? 'localhost';
const URL = process.env.EXPO_PUBLIC_AI_URL ?? `http://${host}:8787`;

export type Suggestion = { title: string; category: string; urgency: Urgency; source: 'ai' | 'sample' };

export async function suggest(note: string, image?: { data: string; mediaType: string }): Promise<Suggestion> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);
  try {
    const response = await fetch(`${URL}/analyze`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ note, image }),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`AI server returned ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}
