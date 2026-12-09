import test from 'node:test';
import assert from 'node:assert/strict';
import { extractJson, validateOutput } from '../src/validate.mjs';
import { generateStructured, StructuredOutputError } from '../src/guard.mjs';
import { fakeModel } from '../src/providers/fake.mjs';
import { ollamaModel } from '../src/providers/ollama.mjs';
import { ticketSchema } from '../src/schema.mjs';

const good = '{"category":"bug","priority":"low","summary":"Button does nothing"}';

test('extractJson handles fenced blocks and surrounding prose', () => {
  assert.deepEqual(extractJson('```json\n{"a":1}\n```'), { a: 1 });
  assert.deepEqual(extractJson('Sure! Here it is: {"a":1} Hope that helps.'), { a: 1 });
  assert.throws(() => extractJson('no json here'));
});
test('validateOutput rejects wrong enum, extra fields, missing fields and non-JSON without throwing', () => {
  assert.equal(validateOutput(ticketSchema, good).ok, true);
  for (const bad of ['{"category":"x","priority":"low","summary":"hello world"}', '{"category":"bug","priority":"low","summary":"hello","extra":1}', '{"category":"bug"}', 'garbage {']) {
    const r = validateOutput(ticketSchema, bad);
    assert.equal(r.ok, false, bad);
    assert.ok(r.errors.length > 0);
  }
});
test('returns on first attempt when output is valid', async () => {
  const model = fakeModel([good]);
  const r = await generateStructured({ model, schema: ticketSchema, prompt: 'p' });
  assert.equal(r.attempts, 1);
  assert.equal(model.calls.length, 1);
});
test('repairs: sends validation errors back and succeeds on the second attempt', async () => {
  const model = fakeModel(['{"category":"nope"}', good]);
  const r = await generateStructured({ model, schema: ticketSchema, prompt: 'p' });
  assert.equal(r.attempts, 2);
  const second = model.calls[1];
  assert.match(second.at(-1).content, /invalid/);
  assert.match(second.at(-1).content, /category|priority|summary/);
});
test('gives up after maxAttempts with a typed error carrying the history', async () => {
  const model = fakeModel(['bad', 'bad', 'bad']);
  await assert.rejects(generateStructured({ model, schema: ticketSchema, prompt: 'p', maxAttempts: 3 }), (e) => e instanceof StructuredOutputError && e.attempts.length === 3);
  assert.equal(model.calls.length, 3);
});
test('rejects an out-of-range maxAttempts so a bug cannot cause unbounded paid calls', async () => {
  for (const n of [0, 11, 1.5, -1]) await assert.rejects(generateStructured({ model: fakeModel([]), schema: ticketSchema, prompt: 'p', maxAttempts: n }), RangeError);
});
test('model errors propagate (no silent swallowing)', async () => {
  await assert.rejects(generateStructured({ model: fakeModel([]), schema: ticketSchema, prompt: 'p' }), /script exhausted/);
});
test('ollama adapter builds the documented request and reads message.content (no live server)', async () => {
  let seen;
  const fetchImpl = async (url, init) => { seen = { url, init }; return { ok: true, json: async () => ({ message: { content: good } }) }; };
  const model = ollamaModel({ baseUrl: 'http://localhost:11434/', model: 'm', schema: ticketSchema, fetchImpl });
  assert.equal(await model([{ role: 'user', content: 'hi' }]), good);
  assert.equal(seen.url, 'http://localhost:11434/api/chat');
  const body = JSON.parse(seen.init.body);
  assert.equal(body.stream, false);
  assert.deepEqual(body.format, ticketSchema);
  assert.equal(body.model, 'm');
});
test('ollama adapter surfaces HTTP errors and malformed bodies', async () => {
  const mk = (resp) => ollamaModel({ model: 'm', schema: ticketSchema, fetchImpl: async () => resp });
  await assert.rejects(mk({ ok: false, status: 500 })([]), /HTTP 500/);
  await assert.rejects(mk({ ok: true, json: async () => ({}) })([]), /no message\.content/);
  assert.throws(() => ollamaModel({ schema: ticketSchema }), /model/);
});
