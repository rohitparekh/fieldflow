const CATEGORIES = ['AC', 'Refrigerator', 'Washing machine', 'Electrical', 'Plumbing', 'Other'];
const URGENCIES = ['low', 'medium', 'high'];
const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

/** @param {{ note?: string, image?: { data: string, mediaType: string } }} [body] */
export function validate({ note = '', image } = {}) {
  if (typeof note !== 'string' || (!note.trim() && !image)) throw new Error('Add a note or a photo');
  if (image && (typeof image.data !== 'string' || !PHOTO_TYPES.includes(image.mediaType))) {
    throw new Error('Unsupported photo type');
  }
  return { note: note.trim().slice(0, 1000), image };
}

function sample(note) {
  const text = note.toLowerCase();
  const category =
    /\bac\b|cooling/.test(text) ? 'AC'
    : /fridge|refrigerator/.test(text) ? 'Refrigerator'
    : /wash/.test(text) ? 'Washing machine'
    : /switch|wire|power|spark/.test(text) ? 'Electrical'
    : /leak|pipe|tap/.test(text) ? 'Plumbing'
    : 'Other';
  const urgency = /spark|smoke|leak|burn/.test(text) ? 'high' : 'medium';
  return { title: note.slice(0, 60) || 'Repair request', category, urgency, source: 'sample' };
}

export async function analyze(body, client) {
  const { note, image } = validate(body);
  if (!client) return sample(note);

  const content = [];
  if (image) content.push({ type: 'image', source: { type: 'base64', media_type: image.mediaType, data: image.data } });
  content.push({ type: 'text', text: `Customer note: ${note || '(none)'}` });

  const response = await client.beta.messages.create({
    model: 'claude-opus-5-6',
    max_tokens: 4000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    system:
      'You triage home repair requests. From the photo and note, give a short title of the likely problem (under 60 characters), a category and an urgency. Use "high" for safety risks or water damage.',
    output_config: {
      effort: 'low',
      format: {
        type: 'json_schema',
        schema: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            category: { type: 'string', enum: CATEGORIES },
            urgency: { type: 'string', enum: URGENCIES },
          },
          required: ['title', 'category', 'urgency'],
          additionalProperties: false,
        },
      },
    },
    messages: [{ role: 'user', content }],
  });

  if (response.stop_reason !== 'end_turn') throw new Error(`AI stopped early: ${response.stop_reason}`);
  const text = response.content.find((block) => block.type === 'text').text;
  return { ...JSON.parse(text), source: 'ai' };
}
