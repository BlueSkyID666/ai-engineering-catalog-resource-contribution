# Tool calling and agents

> Level: intermediate → advanced · Status: **Untested** (conceptual guide; a runnable tool-calling example is planned)

## Why it matters
Tool calling lets a model request that your code do something: look up an order, search documents, send an email. An **agent** is a loop that keeps doing this until a goal is met. This is where an AI feature stops being text and starts having *effects*, so it is where design mistakes become expensive or dangerous.

## Core ideas
- **The model proposes; your code decides.** In tool use (also called function calling), the model returns a structured call and *your application* runs the function (or the provider runs a provider-hosted tool). The model never executes anything by itself. Everything between "call requested" and "call executed" is your control point.
- **Each tool is a privilege.** Give the model only the tools it needs, each with the narrowest permission (read-only database user, a single repository, a sandboxed directory).
- **Classify tools by risk.** Read-only and reversible tools can run automatically. Tools that write, delete, send, pay or touch other people's data need a human approval step, a dry-run, or both.
- **Validate arguments like any untrusted input.** Check types, ranges and ownership (can *this user* access *this record?*) in code, regardless of what the model says. The model's call is a request, not an authorization.
- **Bound the loop.** Cap iterations, total tokens or cost, and wall-clock time. Make destructive operations idempotent or confirmable.
- **Tool output is untrusted too.** Web pages, files, emails and tool results can contain instructions aimed at the model. Do not let them widen what the agent is allowed to do (see [Prompt injection and data safety](prompt-injection-and-data-safety.md)).
- **MCP** (Model Context Protocol) standardizes how tools and data sources are exposed to AI applications. The same rules apply: a connected server is a set of privileges. See our [MCP configuration guide](../templates/mcp-config.md).

## Practical checklist
- [ ] Every tool has a one-line description of what it can change and who approved that.
- [ ] Write/delete/send/spend tools require approval or run in a dry-run mode first.
- [ ] Arguments are validated and authorized in code (including ownership checks).
- [ ] The agent loop has hard limits and a clean stop on error.
- [ ] Every tool call is logged (without secrets) so you can answer "what did it do and why?"
- [ ] A kill switch exists to disable the agent or a single tool without a deploy.

## Common failure modes
- A broad "run any command" or "execute SQL" tool that turns any injection into full access.
- Letting the model choose identifiers (user IDs, file paths) that code trusts without checking ownership.
- Infinite or very long loops after an unexpected tool error.
- Silent partial failures: the agent claims success after a tool failed.

## Try it
1. Write two tools for a toy support bot: `get_order_status(order_id)` (read-only) and `issue_refund(order_id, amount)`.
2. Make `issue_refund` require explicit approval and enforce, in code, that the refund cannot exceed the order total and that the order belongs to the current customer.
3. Write a test where the (fake) model requests a refund for someone else's order and confirm it is refused.

## Sources
- [Claude: Tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview): describes tool use (function calling) as the model returning a structured call that either your application runs (client tools) or the provider runs (server tools)
- [OpenAI: Function calling](https://developers.openai.com/api/docs/guides/function-calling)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [OWASP LLM01: Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/): privilege control, least privilege and human approval for high-risk actions
- [Playwright MCP](https://github.com/microsoft/playwright-mcp) and [GitHub MCP Server](https://github.com/github/github-mcp-server): examples of tool servers that need careful scoping
