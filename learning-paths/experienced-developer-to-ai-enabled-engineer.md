# Learning path: Experienced developer to AI-enabled engineer

> For working developers who want agentic tools to make them faster **while keeping quality, security and ownership of the code**. Plan weeks of deliberate practice on real work. Status: **Untested** as a curriculum.

## Prerequisites
- Professional experience in at least one stack, comfortable with Git, tests, code review
- Access to one AI coding tool permitted by your employer's data policy

## Learning stages
1. **Calibrate.** Use an agent on a low-risk task and measure: what did it do well, where did you correct it, how long did review take?
2. **Context engineering for agents.** Write a concise `AGENTS.md`/`CLAUDE.md` with commands, conventions and boundaries; prune it as it goes stale.
3. **Task decomposition.** Plan → failing tests → small implementation steps → review. Keep diffs small enough to review properly.
4. **Tooling and MCP.** Connect tools with least privilege; learn the risks of tool permissions and untrusted tool output.
5. **Review and verification.** Treat agent output like a junior's pull request: read it, run it, test it, attack it.
6. **Team practice.** Share instruction files, prompts and review checklists; agree what requires human approval.

## Recommended resources
- Agent docs: [Claude Code](https://code.claude.com/docs/en/overview), [OpenAI Codex CLI](https://developers.openai.com/codex/cli), [Aider](https://aider.chat/docs/)
- Instruction files: [AGENTS.md](https://agents.md/), our [AGENTS.md](../templates/AGENTS.md) and [CLAUDE.md](../templates/CLAUDE.md) templates
- Protocol: [Model Context Protocol](https://modelcontextprotocol.io/) and our [MCP config guide](../templates/mcp-config.md)
- Process: the [workflows](../workflows/README.md) and [prompts](../prompts/README.md) in this repository
- Security: [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/), [Gitleaks](https://github.com/gitleaks/gitleaks) for secret scanning
- Testing: [Playwright](https://playwright.dev/)

## Practical exercises
1. Onboard to an unfamiliar repository with the [codebase understanding prompt](../prompts/codebase-understanding.md). Spot-check five citations; record the error rate.
2. Fix a real bug with the [debugging prompt](../prompts/debugging.md): require a failing test first. Revert the fix to confirm the test fails.
3. Run the [code review prompt](../prompts/code-review.md) on your own PR. Reproduce each "Blocker" before accepting it. Count false positives.
4. Add an `AGENTS.md` to a real project, then watch whether the agent follows it. Tighten the rules it ignored.
5. Install one MCP server in a throwaway environment and list exactly what it can read and write.

## Mini-projects
- Ship one feature end to end using the [Feature implementation workflow](../workflows/feature-implementation.md), with the PR template and a written risk note.
- Run the [structured-output-guard example](../examples/structured-output-guard/README.md) and extend its schema to a use case from your job.
- Write a team playbook: what agents may do unattended, what needs approval, what is forbidden.

## Self-assessment questions
- Which of your last agent-written changes would you not merge today, and why?
- What belongs in an instruction file, and what does not?
- How can a tool or web page injected into an agent's context lead to data loss? How do you limit the blast radius?
- How do you know a test is meaningful and not a mirror of the bug?
- What is your rollback plan if an agent-written change breaks production?

## Completion criteria
You have measured results from your own use (time saved, defects found, review effort); maintain an instruction file for a real project; apply approval checkpoints consistently; have a least-privilege setup for tools; and can mentor a teammate through the workflow. Next: [Production engineering with AI](production-engineering-with-ai.md).
