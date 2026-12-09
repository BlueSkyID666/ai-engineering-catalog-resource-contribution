# Workflow: Idea to MVP

> Status: **Untested** (conceptual process; adapt to your stack). Related prompts: [requirements](../prompts/requirements-analysis.md), [architecture](../prompts/software-architecture.md), [database](../prompts/database-design.md).

## Purpose
Go from an idea to a small, working, tested first release without letting an agent build an unreviewable pile of code.

## Prerequisites
- A coding agent you trust with a scoped working directory (see the [tools directory](../tools/README.md))
- A git repository, a test runner and a linter configured (even if empty)
- A project instruction file: start from [templates/AGENTS.md](../templates/AGENTS.md)

## Steps
1. **Define the problem.** Run the requirements prompt. Answer the open questions yourself.
2. **Cut the MVP.** One primary user flow, no more than ~5 stories. Write what is explicitly out of scope.
3. **Choose a boring architecture.** Use the architecture prompt; record the decision as an ADR ([template](../templates/adr.md)).
4. **Scaffold with checks first.** Create the project, formatter, linter, test runner and CI *before* features. Commit.
5. **Build one vertical slice at a time.** For each story: write acceptance tests, let the agent implement, review the diff, run checks, commit. Keep each commit small.
6. **Add auth, validation and error handling early**, not at the end.
7. **Run the security and production-readiness checklists** ([template](../templates/production-readiness-checklist.md)).
8. **Deploy to staging and walk the main flow manually.**

## Human approval checkpoints
- After step 2 (scope), step 3 (architecture/ADR), each merged slice (code review), and before any production deploy.

## Commands and examples
```bash
git init && git checkout -b main
# after scaffolding:
npm test && npm run lint     # or your stack's equivalents; must be green before each commit
git add -p                   # review every hunk the agent produced
git commit -m "feat(orders): create order endpoint with validation"
```

## Expected artifacts
Requirements doc, ADR(s), AGENTS.md, working tested slices, CI config, readiness checklist, staging URL.

## Testing and validation
Each story has automated acceptance tests that fail before implementation and pass after. CI is green. A person other than the author runs the main flow on staging.

## Common failure modes
- Agent builds many features in one go: unreviewable. *Fix:* one story per session/commit.
- Tests written after the code mirror the bugs. *Fix:* tests first, or review tests separately.
- Hallucinated APIs or packages. *Fix:* the build and tests must run; verify new dependencies exist and are maintained before installing.
- Secrets pasted into code. *Fix:* env vars, `.env.example`, secret scanning.

## Recovery and rollback
Small commits make `git revert <sha>` safe. If a slice goes wrong, discard the branch and restart that story with a tighter prompt. Never "fix forward" through several failing generations; return to the last green commit.
