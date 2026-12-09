import Ajv from 'ajv';

const ajv = new Ajv({ allErrors: true, strict: false });

/** Pull a JSON document out of model text, tolerating ```json fences and surrounding prose. */
export function extractJson(text) {
  if (typeof text !== 'string') throw new TypeError('model output must be a string');
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = (fenced ? fenced[1] : text).trim();
  try {
    return JSON.parse(candidate);
  } catch {
    // Fall back to the first balanced-looking {...} or [...] span.
    const start = candidate.search(/[{[]/);
    const end = Math.max(candidate.lastIndexOf('}'), candidate.lastIndexOf(']'));
    if (start === -1 || end <= start) throw new Error('no JSON found in output');
    return JSON.parse(candidate.slice(start, end + 1));
  }
}

/** Returns { ok: true, data } or { ok: false, errors: string[] }. Never throws on bad model output. */
export function validateOutput(schema, text) {
  let data;
  try {
    data = extractJson(text);
  } catch (e) {
    return { ok: false, errors: [`not valid JSON: ${e.message}`] };
  }
  const validate = ajv.compile(schema);
  if (validate(data)) return { ok: true, data };
  return { ok: false, errors: validate.errors.map((e) => `${e.instancePath || '(root)'} ${e.message}`) };
}
