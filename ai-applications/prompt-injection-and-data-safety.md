# Prompt injection and data safety

> Level: intermediate → advanced · Status: **Untested** (conceptual guide; based on the OWASP sources below, not on our own experiments)

## Why it matters
An LLM receives instructions and data in the same stream of text and does not reliably tell them apart. So text the model reads (a user message, a web page, a PDF, an email, an issue, a tool result) can try to change what it does. This is **prompt injection**, the first item (LLM01) in the OWASP Top 10 for LLM Applications. Its impact depends mostly on what your application lets the model *do* and *see*.

## Core ideas
- **Direct injection:** the user's own input alters the model's behaviour. **Indirect injection:** content from external sources the model reads (websites, files, emails, code comments, commit messages, tickets) carries the instructions. Neither needs to be human-visible.
- **No known fool-proof prevention.** OWASP states it is unclear whether fool-proof methods exist, because of how models work, and that RAG and fine-tuning do not fully mitigate it. Plan for *limiting impact*, not for perfect prevention.
- **Input screening is a signal, not a boundary.** OWASP's cheat sheet notes that keyword filters miss paraphrases, other languages and encodings, and flag benign requests. Use them for logging and review, never as the only defence.
- **Design assuming the model can be manipulated.** The most reliable control is architectural: what the model can access and what its outputs can trigger.

OWASP's LLM01 mitigation strategies, restated:
1. **Constrain model behaviour** with a clear role and limits in the system prompt (helpful, but not sufficient).
2. **Define and validate output formats** with deterministic code ([Structured outputs](structured-outputs.md)).
3. **Filter inputs and outputs** for sensitive categories; evaluate groundedness and relevance of responses.
4. **Enforce least privilege.** Give the application, not the model, the API tokens; handle privileged functions in code; minimize access.
5. **Require human approval for high-risk actions.**
6. **Segregate and label untrusted external content** so its influence is limited.
7. **Run adversarial tests**, treating the model as an untrusted user to test your trust boundaries.

**Data privacy** (related, not the same): decide what leaves your system. Minimize personal and confidential data in prompts, never include secrets, check each provider's data-handling and retention terms, avoid putting raw prompts and responses with personal data into general logs, and prefer a local model (for example via [Ollama](https://ollama.com/)) when data must not leave your environment.

## Practical checklist
- [ ] I have listed every source of text the model reads, and marked which are untrusted.
- [ ] The model cannot, on its own, send data out (email, HTTP requests, rendered image/link URLs) or change data without approval.
- [ ] Secrets and tokens are never in the prompt; tools use scoped credentials held by code.
- [ ] Untrusted content is delimited and labelled in the prompt, and outputs are validated.
- [ ] I have a small adversarial test set and run it on every prompt or model change.
- [ ] Prompts and responses are logged with a retention policy and without secrets or unnecessary personal data.

## Common failure modes
- "We told the model to ignore malicious instructions," treated as the control.
- An email or web-summarizing agent with permission to send mail or call arbitrary URLs.
- Rendering model output as HTML or Markdown with live links/images, which can leak data via the URL.
- A coding or support agent reading attacker-controlled text (issues, comments, reviews) with write access.

## Try it
1. Take the support bot from [Tool calling and agents](tool-calling-and-agents.md). Draw a data-flow diagram: every input, every tool, every output destination. Mark trust boundaries.
2. Write five injection attempts (in the user message and inside a "retrieved document"). Predict what could go wrong with each given your tools.
3. Automate them as an evaluation (see [Evaluating LLM applications](evaluating-llm-applications.md)); [promptfoo](https://www.promptfoo.dev/) supports red-teaming LLM applications.
4. Fix the *design* (permissions, approvals), then re-run.

## Sources
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
- [OWASP LLM01: Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
- [OWASP LLM Prompt Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [promptfoo](https://www.promptfoo.dev/)
