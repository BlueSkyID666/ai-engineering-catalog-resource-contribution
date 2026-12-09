# Workflow: AI-assisted code review

> Status: **Untested** (conceptual). Related: [code-review prompt](../prompts/code-review.md), [review checklist](../templates/code-review-checklist.md).

## Purpose
Use an AI reviewer to catch more issues before a human approves, without replacing the human decision.

## Prerequisites
A pull request with a description and passing CI; an approved tool for your repository's confidentiality level.

## Steps
1. **Author self-review** first: read your own diff top to bottom.
2. **Run CI** (tests, lint, type check, secret scan).
3. **Run the AI review** with the [code-review prompt](../prompts/code-review.md) against the diff and the linked issue.
4. **Triage findings**: reproduce each Blocker or discard it. Record false positives so the prompt can be tuned.
5. **Fix and re-run** relevant tests.
6. **Human review** using the [checklist](../templates/code-review-checklist.md); the human reviewer decides.

## Human approval checkpoints
Merge approval always belongs to a human reviewer. The AI review is advisory input.

## Commands and examples
```bash
git diff origin/main...HEAD > /tmp/change.diff   # input for the review prompt
npm test && npm run lint
```

## Expected artifacts
Triaged findings list, fixes, a human approval on the PR.

## Testing and validation
Each accepted finding gets a test or a documented reason. Track how many AI findings were real vs false to calibrate trust.

## Common failure modes
- Treating AI approval as sufficient. *Fix:* human sign-off required.
- Flood of low-value comments. *Fix:* ask for ranked findings with failing scenarios only.
- Sending private code to an unapproved service. *Fix:* check your organization's policy first.

## Recovery and rollback
Reviews do not change production. If a missed bug reaches production, follow the [deployment and rollback workflow](deployment-and-rollback.md) and add a test or checklist item so it is caught next time.
