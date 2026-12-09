# Workflow: Bug investigation

> Status: **Untested** (conceptual). Related: [debugging prompt](../prompts/debugging.md).

## Purpose
Find a bug's root cause with reproducible evidence and fix it with a regression test.

## Prerequisites
A way to run the app or tests locally; logs or a report with steps; read access to the relevant code.

## Steps
1. **Reproduce** locally. If you cannot, collect more data; do not guess.
2. **Capture the failure as an automated test** (or a minimal script).
3. **Hypothesize and test** one cause at a time (logging, debugger, `git bisect` for regressions).
4. **Identify the root cause** with file and line evidence.
5. **Apply the smallest fix**; avoid drive-by refactors.
6. **Verify**: the new test passes, the full suite passes, and the original scenario is fixed.
7. **Document**: PR description includes cause, fix, and how it was verified.

## Human approval checkpoints
Root-cause explanation reviewed before the fix is merged · any hotfix to production.

## Commands and examples
```bash
git bisect start <bad-sha> <good-sha>
git bisect run npm test -- path/to/regression.test.js
git bisect reset
```

## Expected artifacts
Failing-then-passing test, root-cause note, minimal fix, PR.

## Testing and validation
Revert the fix locally and confirm the regression test fails again; restore the fix and confirm it passes.

## Common failure modes
- "Fixing" symptoms (adding try/catch, retries) that hide the cause.
- Agent proposes a plausible but wrong cause. *Fix:* require an experiment that proves it.
- Fix works locally but not in production. *Fix:* compare environment, config and data shape.

## Recovery and rollback
If the fix makes things worse, revert the commit and redeploy the previous build. Keep the regression test either way.
