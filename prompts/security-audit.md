# Application security review

> Category: Security · Level: intermediate → advanced · Status: **Untested**

## Objective
Find likely vulnerabilities in a web application using a structured checklist, with evidence, and without exploiting anything.

## Required inputs
- `{{REPO_PATH}}` and `{{STACK}}`
- `{{DATA_SENSITIVITY}}`: what sensitive data the app handles
- `{{THREAT_MODEL}}`: who might attack it and how, if known

## Constraints
- Static review of code you own. No scanning or attacking third-party or production systems.
- Reference the OWASP Top 10 and Cheat Sheet Series for classification and remediation guidance.

## Prompt
```text
Perform a defensive security review of {{REPO_PATH}} ({{STACK}}). Sensitive data: {{DATA_SENSITIVITY}}. Threat model: {{THREAT_MODEL}}.

Check, citing file:line for each issue:
- Authentication and session management; password storage; token lifetime and revocation
- Authorization: every endpoint and object access (IDOR / broken access control), tenant isolation
- Injection: SQL, command, template, NoSQL; output encoding / XSS; SSRF; path traversal
- Secrets in code, config or history; unsafe logging of PII or tokens
- Dependency risk: known-vulnerable or abandoned packages (list names/versions to look up; do not guess CVEs)
- CSRF, CORS, security headers, file upload handling, rate limiting
- For LLM features: prompt injection, tool permissions, data exfiltration, output used unsanitised

For each finding: severity (with reasoning), exploit scenario in words (no working exploit code), and a specific fix. List what you could not assess.
```

## Deliverables
Findings table (severity, location, scenario, fix), a prioritised remediation plan, and a list of unassessed areas.

## Validation
- Reproduce each High finding in a local test environment you own; write a failing test, then fix.
- Run a secret scanner and a dependency audit with real tools; do not rely on the model's memory of CVEs.
- Have a security-aware human review the plan.

## Safety
Defensive use only on systems you are authorized to test. Never paste real secrets or customer data. Rotate any credential found.
