import { validateOutput } from './validate.mjs';

export class StructuredOutputError extends Error {
  constructor(message, attempts) {
    super(message);
    this.name = 'StructuredOutputError';
    this.attempts = attempts;
  }
}

/**
 * Ask `model` for output matching `schema`; on invalid output, send the validation errors back and retry.
 * @param {{ model: (messages: {role:string,content:string}[]) => Promise<string>, schema: object, prompt: string, maxAttempts?: number }} opts
 * @returns {Promise<{ data: any, attempts: number }>}
 * @throws {StructuredOutputError} after maxAttempts invalid responses. Callers must handle this.
 */
export async function generateStructured({ model, schema, prompt, maxAttempts = 3 }) {
  if (!Number.isInteger(maxAttempts) || maxAttempts < 1 || maxAttempts > 10) throw new RangeError('maxAttempts must be an integer from 1 to 10');
  const messages = [
    { role: 'system', content: `Reply with a single JSON document that matches this JSON Schema. No prose.\n${JSON.stringify(schema)}` },
    { role: 'user', content: prompt },
  ];
  const history = [];
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const text = await model(messages);
    const result = validateOutput(schema, text);
    history.push({ attempt, ok: result.ok, errors: result.ok ? [] : result.errors });
    if (result.ok) return { data: result.data, attempts: attempt };
    messages.push({ role: 'assistant', content: text });
    messages.push({ role: 'user', content: `Your reply was invalid:\n- ${result.errors.slice(0, 5).join('\n- ')}\nReturn corrected JSON only.` });
  }
  throw new StructuredOutputError(`no valid output after ${maxAttempts} attempts`, history);
}
