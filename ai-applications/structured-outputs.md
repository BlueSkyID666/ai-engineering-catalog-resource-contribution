# Structured outputs: getting data your code can trust

> Level: intermediate · Status: **Untested** as a guide. The linked [example](../examples/structured-output-guard/README.md) has passing tests; its Ollama adapter has not been run against a live server.

## Why it matters
Application code needs predictable data (an enum, a number, an array), not free text. If you parse model text with ad-hoc string handling, small format changes break production. The goal: **the rest of your system only ever sees data that passed validation.**

## Core ideas
1. **Ask for a schema.** Many providers offer a way to constrain output to a JSON Schema (see the official docs below for what each supports today, and for which models). Local runtimes such as Ollama do too. Use it when available.
2. **Validate anyway, in your own code.** A provider feature narrows what the model produces; it does not replace your validation. Models can refuse, stop early or return something your *business* rules reject even when the shape is valid.
3. **Make schemas strict.** Closed objects (no extra fields), enums instead of free strings, length limits, required fields. Strict schemas also reject injected or invented fields.
4. **Repair with a bounded loop.** If validation fails, send the errors back and retry a small, fixed number of times. Then fail loudly with a typed error; never "best effort" parse.
5. **Separate shape from truth.** A valid `{"refund_amount": 5000}` is still wrong if the order was $50. Check semantic rules against your own data.

## Practical checklist
- [ ] Every model response that feeds code goes through a validator.
- [ ] Schemas disallow unknown fields and constrain values.
- [ ] Retries are capped, and the cap is tested.
- [ ] A final failure is a handled error path (queue for review, show a message), not an exception that reaches the user.
- [ ] Validated fields are still treated as untrusted when used in SQL, shell commands, file paths or HTML.

## Common failure modes
- Trusting a provider's schema feature and skipping validation, then breaking when the model, endpoint or SDK changes.
- Open schemas (`additionalProperties` allowed) that let injected content through.
- Unlimited retries that quietly multiply cost.
- Logging raw model output containing personal data.

## Try it
1. Run the [structured-output-guard example](../examples/structured-output-guard/README.md) (`npm run demo`) and read `src/guard.mjs`.
2. Change the schema to your own use case (for example, extracting action items from meeting notes). Write three bad outputs and confirm each is rejected.
3. Add a semantic rule on top of the schema (for example, due date must not be in the past) and test it.

## Sources
- [Claude: Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [OpenAI: Structured model outputs](https://developers.openai.com/api/docs/guides/structured-outputs)
- [Ollama: Structured outputs](https://docs.ollama.com/capabilities/structured-outputs)
- [OWASP LLM01: Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/): recommends defining expected output formats and validating them with deterministic code
