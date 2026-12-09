# Workflow: Implement a feature in an existing codebase

> Status: **Untested** (conceptual). Related: [codebase understanding](../prompts/codebase-understanding.md), [test generation](../prompts/test-generation.md), [code review](../prompts/code-review.md).

## Purpose
Add a feature to an existing project with small, reviewed, tested changes that follow the project's conventions.

## Prerequisites
- A green baseline: tests and linters pass on `main`
- An instruction file (AGENTS.md / CLAUDE.md) describing commands and conventions
- A clear spec or issue with acceptance criteria

## Steps
1. **Create a branch** from an up-to-date `main`.
2. **Orient (read-only).** Ask the agent to map the relevant code and propose a plan listing files to touch. Do not allow edits yet.
3. **Review the plan.** Correct scope, naming, and any security-sensitive parts.
4. **Write failing tests** for the acceptance criteria. Confirm they fail for the right reason.
5. **Implement in small steps**, running tests after each. Reject unrelated refactors.
6. **Self-review the diff** (`git diff`), then run the [code-review prompt](../prompts/code-review.md) as a second look.
7. **Run full checks** (tests, lint, type check, build). Update docs and changelog.
8. **Open a PR** using the [PR template](../templates/pull-request-template.md).

## Human approval checkpoints
Plan approval (step 3) · PR review and merge decision (step 8) · any dependency addition, schema change or permission change.

## Commands and examples
```bash
git switch -c feat/export-invoices
npm test -- --watch=false          # baseline must be green first
git diff --stat                    # watch for surprise files
```

## Expected artifacts
Plan, tests, implementation diff, updated docs, PR description with test evidence.

## Testing and validation
New tests fail without the change and pass with it. Full suite green. Manual check of the golden path and one failure path.

## Common failure modes
- Agent edits unrelated files. *Fix:* constrain scope in the prompt; reject the hunks.
- Ignores project conventions. *Fix:* document them in AGENTS.md and point to an example file.
- Weak tests that assert implementation details. *Fix:* assert behaviour; do the mutation check from the test-generation prompt.

## Recovery and rollback
Work on a branch; discard it if the approach is wrong. After merge, revert with `git revert -m 1 <merge-sha>`. Ship risky features behind a feature flag so they can be switched off without a deploy.
