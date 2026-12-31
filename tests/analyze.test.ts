import { describe, expect, it } from 'vitest';
import { analyze, validate } from '../server/analyze.mjs';

describe('analyze', () => {
  it('rejects a request with no note and no photo', () => {
    expect(() => validate({})).toThrow();
  });
  it('rejects an unsupported photo type', () => {
    expect(() => validate({ note: 'x', image: { data: 'abc', mediaType: 'image/heic' } })).toThrow();
  });
  it('returns a labelled sample without a client', async () => {
    const result = await analyze({ note: 'My AC is leaking water' }, null);
    expect(result).toMatchObject({ source: 'sample', category: 'AC', urgency: 'high' });
  });
  it('parses the model reply', async () => {
    const reply = { title: 'Drum not spinning', category: 'Washing machine', urgency: 'medium' };
    const client = { beta: { messages: { create: async () => ({ stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify(reply) }] }) } } };
    expect(await analyze({ note: 'washer stuck' }, client)).toEqual({ ...reply, source: 'ai' });
  });
  it('fails on a refusal', async () => {
    const client = { beta: { messages: { create: async () => ({ stop_reason: 'refusal', content: [] }) } } };
    await expect(analyze({ note: 'x' }, client)).rejects.toThrow();
  });
});
