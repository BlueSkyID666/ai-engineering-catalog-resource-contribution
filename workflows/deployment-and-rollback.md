# Workflow: Deployment and rollback

> Status: **Untested** (conceptual; adapt to your hosting). Related: [deployment checklist](../templates/production-readiness-checklist.md).

## Purpose
Release changes in a controlled way with a rehearsed way back.

## Prerequisites
CI-built, versioned artifact; staging environment resembling production; monitoring and alerts; a backup you have restored at least once; documented rollback command.

## Steps
1. **Freeze the release candidate** (tag, immutable build).
2. **Deploy to staging**; run smoke tests and the main user flow.
3. **Check migrations**: backward-compatible (expand, then contract). Confirm the previous app version still works with the new schema.
4. **Review the readiness checklist** and confirm monitoring and alerts for this change.
5. **Deploy to production gradually** (canary, percentage rollout, or off-peak) if your platform supports it.
6. **Watch** error rate, latency and key business metrics for an agreed period.
7. **Decide**: proceed, or roll back at the first sign of regression.

## Human approval checkpoints
Go/no-go before production · decision to roll back or continue after the watch period. Agents must not deploy to production on their own.

## Commands and examples
```bash
git tag -a v1.4.0 -m "release 1.4.0" && git push origin v1.4.0
# rollback = redeploy the previous tag with your platform's command, for example:
# <deploy-tool> deploy --version v1.3.2
```
(Replace with your platform's real command; this repository does not assume a host.)

## Expected artifacts
Release tag, deploy log, smoke-test results, metrics snapshot, rollback notes.

## Testing and validation
Smoke tests pass on staging and production. A dry-run of the rollback has been done on staging.

## Common failure modes
- Destructive migration blocks rollback. *Fix:* expand/contract; never drop columns in the same release that stops using them.
- No one knows the rollback command. *Fix:* write it in the release notes and test it.
- Config or secrets differ between environments. *Fix:* config diff check; secrets from a manager, never from the repo.

## Recovery and rollback
Redeploy the last known-good artifact; if data changed, restore from backup only after assessing data loss. Write a blameless postmortem and add a check that would have caught the failure.
