# Learning path: Production engineering with AI

> For developers and small teams whose AI-built software is going (or already went) live. The focus is reliability, security and operations: the difference between a prototype and a product. Status: **Untested** as a curriculum.

## Prerequisites
- A working application, even a prototype
- Comfort with Git, a test runner and a command line

## Learning stages
1. **Twelve-factor basics.** Config in the environment, stateless processes, logs as streams, dev/prod parity.
2. **Security baseline.** Authentication, authorization (object-level!), input validation, secrets management, dependency hygiene.
3. **Testing pyramid.** Unit, integration and a few end-to-end tests on critical flows.
4. **CI/CD.** Every change runs checks automatically; releases are versioned and reproducible.
5. **Containers and environments.** Reproducible builds; staging that resembles production.
6. **Observability and incident response.** Logs, metrics, alerts, runbooks, blameless postmortems.
7. **Releases and rollback.** Backward-compatible migrations, gradual rollout, rehearsed rollback.
8. **If the product uses LLMs:** prompt-injection risk, data privacy, cost and evaluation.

## Recommended resources
- Architecture and deployment: [The Twelve-Factor App](https://12factor.net/)
- Operations: [Site Reliability Engineering](https://sre.google/sre-book/table-of-contents/)
- Containers: [Docker: Learn](https://docs.docker.com/learn/)
- Security: [OWASP Top Ten](https://owasp.org/www-project-top-ten/), [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/), [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/), [Gitleaks](https://github.com/gitleaks/gitleaks)
- Testing and evaluation: [Playwright](https://playwright.dev/), [promptfoo](https://www.promptfoo.dev/)
- Performance and accessibility: [web.dev Learn](https://web.dev/learn), [MDN accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- Our material: [Idea to MVP](../workflows/idea-to-mvp.md), [Deployment and rollback](../workflows/deployment-and-rollback.md), [security review prompt](../prompts/security-audit.md), [production readiness checklist](../templates/production-readiness-checklist.md), [incident prompt](../prompts/incident-troubleshooting.md)

## Practical exercises
1. Run a secret scan over your repository history. If you find a real secret, rotate it (deleting it from git is not enough).
2. Take any endpoint that returns an object by id. Write a test proving user A cannot read user B's object. Fix it if the test fails.
3. Do a restore drill: restore a backup into a fresh database and run your smoke test.
4. Practise rollback on staging: deploy a bad version on purpose, detect it from metrics, roll back.
5. Write a runbook for your two most likely failures.

## Mini-projects
- Complete the [production readiness checklist](../templates/production-readiness-checklist.md) for your app; mark every unchecked item with an owner and a decision.
- Add CI that runs tests, lint and a secret scan on every pull request (use this repository's [CI workflow](../.github/workflows/ci.yml) as a starting point).
- Write a blameless postmortem for a (real or simulated) incident using the [incident prompt](../prompts/incident-troubleshooting.md) outline.

## Self-assessment questions
- What is the difference between authentication and authorization? Show an IDOR bug.
- Why must a database migration be backward-compatible with the previous app version?
- What did your last restore test prove, and what did it not?
- Which three alerts would page you, and why those?
- If your app sends user data to an LLM, what is your data-retention and injection story?

## Completion criteria
Your project has automated tests and CI, a tested rollback, a restored-from-backup proof, a secrets policy and scan, basic monitoring with alerts, documented known limitations, and a completed readiness checklist you could show to a reviewer.
