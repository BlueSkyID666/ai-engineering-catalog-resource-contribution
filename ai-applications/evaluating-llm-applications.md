# Evaluating LLM applications

> Level: intermediate → advanced · Status: **Untested** (conceptual guide; an evaluation example is planned)

## Why it matters
You cannot see quality by trying a prompt a few times. A small change to a prompt, model or retrieval step can fix one case and break ten. **Evaluations (evals)** are repeatable tests for model-driven behaviour, so you can change things with evidence instead of hope.

## Core ideas
- **Start with a golden set.** 20-50 realistic inputs with the outcome you expect, drawn from real usage where privacy allows. Include hard cases, edge cases and known failures. Keep it in version control.
- **Prefer deterministic checks.** Schema validity, required fields, exact values, "must not contain", tool called with correct arguments, latency and cost under a limit. These are cheap, stable and explainable.
- **Use model-graded checks carefully.** Rubric-based grading by another model can score open-ended quality, but it is itself an unreliable component: calibrate against human judgments on a sample, keep rubrics specific, and do not use it for safety-critical decisions alone.
- **Test the whole pipeline.** For retrieval (RAG), check retrieval quality separately from answer quality; OWASP's guidance mentions evaluating context relevance, groundedness and question/answer relevance.
- **Include adversarial cases.** Prompt-injection attempts and forbidden requests belong in the same suite (see [Prompt injection and data safety](prompt-injection-and-data-safety.md)).
- **Run on every change, track over time.** Treat a drop in pass rate like a failing test. Record model, prompt version and date with each run, since providers update models.
- **Humans stay in the loop.** Periodically read real failures; update the golden set.

## Practical checklist
- [ ] A versioned golden set exists, with expected outcomes written before running.
- [ ] Most checks are deterministic; model-graded checks are calibrated against human review.
- [ ] Safety/injection cases are included.
- [ ] Evals run in CI or before each release, and results are stored.
- [ ] Pass criteria are written down (for example, no regression on critical cases).

## Common failure modes
- Tuning a prompt to the golden set until it overfits, then failing on new inputs. Keep a held-out set.
- Using the model being tested to judge itself without calibration.
- Averages that hide a severe failure class. Report per-category results.
- A golden set that is never updated after production incidents.

## Try it
1. Take the [structured-output-guard example](../examples/structured-output-guard/README.md) and write 15 triage tickets with expected categories.
2. Score a real or scripted model against them with deterministic checks; list the failures.
3. Try [promptfoo](https://www.promptfoo.dev/), a CLI and library for evaluating prompts and models and red-teaming LLM applications, and port your checks to it. (Not yet run by the Shiporix maintainers; follow its official docs.)

## Sources
- [promptfoo](https://www.promptfoo.dev/)
- [OWASP LLM01: Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/): adversarial testing; RAG Triad evaluation
- [Playwright](https://playwright.dev/): end-to-end testing of the application around the model
- [Claude developer documentation](https://platform.claude.com/docs/en/home), [OpenAI API documentation](https://developers.openai.com/api/docs)
