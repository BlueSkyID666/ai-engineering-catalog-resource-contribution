# AI-assisted development vs building AI-powered applications

> Level: beginner → intermediate · Status: **Untested** (conceptual guide; no code to run)

## Why it matters
"AI engineering" covers two different jobs that are often confused. Mixing them up leads to wrong expectations: tips for getting a coding agent to write good code do not tell you how to ship a feature that *calls* a model.

## Core ideas
| Aspect | AI-assisted development | Building an AI-powered application |
|---|---|---|
| What AI does | Helps **you** write, test and review code | Is a **component of your product** that your users interact with |
| Who sees the output | You, before it ships | End users, at runtime |
| Main risk | Wrong or insecure code reaches production | Wrong, unsafe or manipulated model output reaches users or systems |
| How you control quality | Code review, tests, CI | Output validation, evaluations, guardrails, monitoring |
| Typical Shiporix material | [Workflows](../workflows/README.md), [prompts](../prompts/README.md), [templates](../templates/README.md) | These guides and the [examples](../examples/README.md) |

You often do both at once: using a coding agent to build an app that calls a model. Keep the two threads separate in your head.

What changes when a model is part of your product:
- **Output can vary between calls and is not guaranteed correct.** Treat it as untrusted input to the rest of your system, never as a trusted function result.
- **Quality is measured, not assumed.** You need a set of test cases and a way to score them before you change a prompt or model (see [Evaluating LLM applications](evaluating-llm-applications.md)).
- **There is a new attack surface.** Instructions and data share one channel, so content the model reads can try to steer it (see [Prompt injection and data safety](prompt-injection-and-data-safety.md)).
- **Cost and latency are product concerns.** Usage-based billing means retries, long prompts and agent loops have a price. Measure them.
- **Vendors change.** Models, limits and features are renamed or retired. Pin versions where the provider allows it and re-check official documentation.

## Practical checklist
- [ ] I can say, for each AI feature, whether the model's output is shown to a user, stored, or used to trigger an action.
- [ ] Output is validated by deterministic code before it is used (see [Structured outputs](structured-outputs.md)).
- [ ] The model has only the permissions it needs; risky actions need human approval (see [Tool calling and agents](tool-calling-and-agents.md)).
- [ ] There is a test set and a repeatable way to run it.
- [ ] I know what data is sent to which provider, and I have checked their data-handling terms.

## Common failure modes
- Treating a demo that "worked once" as evidence the feature works.
- Putting secrets or customer data into prompts without a policy for it.
- Using the same prompt tips for coding agents and for production features, then being surprised by variability at scale.

## Try it
Pick one feature in a project you know. Write down: input, what the model decides, where the output goes, what the worst plausible wrong output is, and which check would catch it. If you cannot name a check, that is your first task.

## Sources
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/): risk catalogue for LLM-based applications
- [Claude developer documentation](https://platform.claude.com/docs/en/home) and [OpenAI API documentation](https://developers.openai.com/api/docs): official provider docs
- [Hugging Face Learn](https://huggingface.co/learn): free courses
