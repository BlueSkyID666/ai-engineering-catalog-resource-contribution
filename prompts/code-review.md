# Code review

> Category: Review · Level: intermediate → advanced · Status: **Untested**

## Objective
Get a prioritised, evidence-based review of a change, focused on correctness, security and maintainability.

## Required inputs
- `{{DIFF_OR_BRANCH}}`: the change under review (diff, PR or branch vs base)
- `{{INTENT}}`: what the change is supposed to do (issue or spec)
- `{{STANDARDS}}`: link or summary of coding standards

## Constraints
- Review the diff and the code it touches, not the whole repository.
- Do not report style nitpicks that a linter would catch.

## Prompt
```text
Review {{DIFF_OR_BRANCH}} against this intent: {{INTENT}}. Standards: {{STANDARDS}}.

Report findings grouped as: Blocker, Should fix, Consider. For each finding give: file:line, what is wrong, a concrete failing scenario (inputs -> wrong result), and a suggested fix.
Check specifically: logic errors and edge cases; error handling; input validation; authn/authz; injection and unsafe deserialization; secrets or PII in logs; concurrency and race conditions; migrations and backward compatibility; missing or weak tests; performance traps (N+1 queries, unbounded loops).
Also say whether the change actually does what the intent says, and list what is NOT covered by tests.
Only report issues you can justify from the code. If unsure, label it "Question" rather than asserting.
```

## Deliverables
Ranked findings with file:line, failing scenarios and fixes; a short verdict.

## Validation
- Verify each Blocker by reproducing it or reading the code yourself; discard false positives.
- Run tests and linters on the branch independently.
- A human approver makes the merge decision.

## Safety
AI review supplements human review and does not replace it. Do not send private repository code to a service your organization has not approved.
