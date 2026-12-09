#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { generateStructured, StructuredOutputError } from './guard.mjs';
import { fakeModel } from './providers/fake.mjs';
import { ollamaModel } from './providers/ollama.mjs';
import { ticketSchema, examplePrompt } from './schema.mjs';

const { values } = parseArgs({ options: { provider: { type: 'string', default: 'fake' } } });

let model;
if (values.provider === 'fake') {
  // Scripted: first reply is invalid (wrong enum, extra field), second is valid, so you can see the repair loop.
  model = fakeModel([
    '```json\n{"category":"payments","priority":"urgent","summary":"Charged twice","note":"x"}\n```',
    '{"category":"billing","priority":"high","summary":"Customer charged twice for March invoice"}',
  ]);
} else if (values.provider === 'ollama') {
  model = ollamaModel({ baseUrl: process.env.OLLAMA_BASE_URL, model: process.env.OLLAMA_MODEL, schema: ticketSchema });
} else {
  console.error('Unknown --provider. Use "fake" or "ollama".');
  process.exit(2);
}

try {
  const { data, attempts } = await generateStructured({ model, schema: ticketSchema, prompt: examplePrompt });
  console.log(`valid after ${attempts} attempt(s):`);
  console.log(JSON.stringify(data, null, 2));
} catch (e) {
  if (e instanceof StructuredOutputError) {
    console.error(`${e.message}\n${JSON.stringify(e.attempts, null, 2)}`);
    process.exit(1);
  }
  console.error(`error: ${e.message}`);
  process.exit(1);
}
