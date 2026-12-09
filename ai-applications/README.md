# Building AI applications

Guides for building software that **uses** models: structured outputs, tools and agents, prompt injection and data safety, and evaluation. This is different from *AI-assisted development* (using a coding agent to write code), which is covered by the [workflows](../workflows/README.md) and [prompts](../prompts/README.md). [AI-assisted development vs building AI-powered applications](ai-assisted-vs-ai-powered.md) explains the difference.

Each guide has: why it matters, core ideas, a practical checklist, common failure modes, an exercise and verified sources. Provider features change quickly, so the guides teach concepts and link to official documentation instead of repeating API details.

> **Status:** conceptual guides, labelled **Untested**. Only the linked example has automated tests.

| Guide | Use it to |
|---|---|
| [AI-assisted development vs building AI-powered applications](ai-assisted-vs-ai-powered.md) | Understand the two jobs and what changes when a model is part of your product |
| [Structured outputs](structured-outputs.md) | Make model output safe for your code to consume |
| [Tool calling and agents](tool-calling-and-agents.md) | Give a model capabilities with least privilege and human approval |
| [Prompt injection and data safety](prompt-injection-and-data-safety.md) | Design for manipulated input; protect data and secrets |
| [Evaluating LLM applications](evaluating-llm-applications.md) | Test model-driven behaviour repeatably |

Planned: LLM fundamentals, embeddings and vector search, retrieval-augmented generation (RAG), local model inference, multimodal applications, cost optimization, observability, human-in-the-loop design.
