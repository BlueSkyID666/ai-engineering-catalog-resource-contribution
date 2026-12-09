# Prompt library

Original, reusable prompts for verifiable engineering outcomes. Each has the same seven sections: **Objective, Required inputs, Constraints, Prompt, Deliverables, Validation, Safety**. Replace `{{PLACEHOLDERS}}`. Every prompt asks the agent to *show evidence* and ends with human validation steps, because the goal is shippable software, not plausible text.

> **Status:** all prompts are labelled **Untested** in their headers: they are well-formed starting points, not benchmarked results. Tell us what works and what does not.

| Prompt | Category | Use it to |
|---|---|---|
| [Requirements analysis](requirements-analysis.md) | Planning | Turn an idea into testable requirements and an MVP cut |
| [Software architecture](software-architecture.md) | Architecture | Compare options and record a decision (ADR) |
| [Database design](database-design.md) | Data | Design or review a schema with indexes and reversible migrations |
| [Codebase understanding](codebase-understanding.md) | Existing code | Build a cited, read-only map of an unfamiliar repo |
| [Debugging](debugging.md) | Debugging | Reproduce, find root cause, fix with a regression test |
| [Code review](code-review.md) | Review | Ranked findings with failing scenarios |
| [Security review](security-audit.md) | Security | Defensive review against OWASP-style checklist |
| [Test generation](test-generation.md) | Testing | Add tests and prove they can fail |
| [Legacy modernization](legacy-modernization.md) | Modernization | Incremental plan protected by characterization tests |
| [Incident troubleshooting](incident-troubleshooting.md) | Operations | Read-only triage and postmortem outline |

Planned: API design, backend/frontend implementation, UI/UX and accessibility, performance, refactoring, documentation, SEO, deployment/DevOps. See [ROADMAP](../ROADMAP.md).
