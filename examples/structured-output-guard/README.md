# Structured output guard

> **Status:** core logic **verified** (9 unit tests pass, mutation-checked, run in CI). The Ollama adapter's request/response mapping is unit-tested against the documented API shape, but it has **not been run against a live Ollama server** by the maintainers.

## Purpose
LLMs sometimes return JSON that is malformed, has the wrong enum value, or contains invented fields. This small module validates model output against a JSON Schema and, if invalid, sends the validation errors back and asks the model to repair its answer, up to a bounded number of attempts. It is provider-agnostic: a "model" is just `async (messages) => string`.

This is the *AI application engineering* side (building AI-powered software), not AI-assisted coding.

## Requirements
- Node.js 20 or newer
- No API keys and no network for the demo and tests
- Optional: a local [Ollama](https://ollama.com/) server for `npm run demo:ollama`

## Install
```bash
cd examples/structured-output-guard
npm install
```

## Environment variables
Only for the Ollama demo. Copy [`.env.example`](.env.example) and export the values (the CLI reads `process.env`; it does not load `.env` files itself):
- `OLLAMA_BASE_URL`: default `http://localhost:11434`
- `OLLAMA_MODEL`: name of a model you have pulled locally

## Usage
```bash
npm run demo                 # offline: a scripted model fails once, then succeeds
OLLAMA_MODEL=your-model npm run demo:ollama
npm test
```
In your own code:
```js
import { generateStructured } from './src/guard.mjs';
const { data, attempts } = await generateStructured({ model, schema, prompt, maxAttempts: 3 });
```
Always handle `StructuredOutputError`: after `maxAttempts` invalid replies the function throws, with the per-attempt errors in `error.attempts`.

## Security considerations
- **Validation is a safety net, not a trust boundary.** Valid JSON can still be wrong, biased or malicious in content. Never use fields directly in SQL, shell commands or file paths; treat them as untrusted input.
- Model output can be influenced by prompt injection in the data you feed it. Keep `additionalProperties: false` and tight enums so injected fields are rejected.
- Retries cost money and time on hosted models. `maxAttempts` is capped at 10 and defaults to 3.
- The repair message includes at most five validation errors and not the schema values from your data. Do not put secrets in prompts.

## Tests
`npm test` covers JSON extraction, schema rejection (wrong enum, extra/missing fields, non-JSON), first-try success, repair on the second attempt, giving up with a typed error, the attempt cap, error propagation, and the Ollama request/response mapping with an injected `fetch`.

## Known limitations
- Not tested against a live model server by the maintainers. Real models fail in more varied ways than the scripted ones.
- JSON extraction takes the first `{...}`/`[...]` span; unusual outputs with multiple JSON documents are not handled.
- No streaming, no tool calling, no token or cost accounting, no provider other than Ollama and the fake one.
- Ajv compiles the schema on every validation; cache the compiled validator if you call it in a hot path.
