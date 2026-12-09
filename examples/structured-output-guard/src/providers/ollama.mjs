/**
 * Ollama adapter. Request shape follows the Ollama structured-output docs: POST /api/chat with
 * `stream: false` and `format` set to a JSON Schema; the reply text is `message.content`.
 * `fetchImpl` is injectable so the request/response mapping can be unit-tested without a server.
 */
export function ollamaModel({ baseUrl = 'http://localhost:11434', model, schema, fetchImpl = fetch, timeoutMs = 60000 }) {
  if (!model) throw new Error('ollamaModel: `model` is required (set OLLAMA_MODEL)');
  return async (messages) => {
    const res = await fetchImpl(`${baseUrl.replace(/\/$/, '')}/api/chat`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ model, messages, stream: false, format: schema }),
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) throw new Error(`Ollama request failed: HTTP ${res.status}`);
    const body = await res.json();
    const content = body?.message?.content;
    if (typeof content !== 'string') throw new Error('Ollama response has no message.content');
    return content;
  };
}
