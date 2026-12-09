# Debug a failing behaviour (evidence first)

> Category: Debugging · Level: all · Status: **Untested**

## Objective
Find the root cause using a reproducible failing test, not by guessing fixes.

## Required inputs
- `{{SYMPTOM}}`: what happens versus what should happen
- `{{REPRO}}`: steps, input and environment
- `{{LOGS}}`: error output or stack trace (secrets removed)
- `{{SUSPECT_AREA}}`: optional files or modules

## Constraints
- Reproduce before fixing. Change one thing at a time.
- The fix must be the smallest change that addresses the root cause.

## Prompt
```text
Symptom: {{SYMPTOM}}
Reproduction: {{REPRO}}
Logs: {{LOGS}}
Suspect area: {{SUSPECT_AREA}}

Follow this loop and show your evidence at each step:
1. Restate the expected vs actual behaviour. Write a minimal failing test or script that reproduces it. Run it and show it fails for the stated reason.
2. List 3 plausible hypotheses, ranked, each with a cheap experiment that would confirm or reject it (add logging, inspect a value, bisect).
3. Run the experiments. Report what each result proves. Discard rejected hypotheses explicitly.
4. State the root cause with file:line evidence.
5. Apply the smallest fix. Show the diff.
6. Re-run the failing test (must pass) and the full test suite (no new failures). Add a regression test.
7. Say what else could be affected by the same cause.
If you cannot reproduce, stop and ask me for more information instead of guessing.
```

## Deliverables
Failing test, root-cause explanation with evidence, minimal diff, regression test, test output.

## Validation
- The new test fails before the fix and passes after (verify by reverting the fix).
- Full suite and linters pass.
- You can explain the root cause in two sentences.

## Safety
Do not debug against production data or with production credentials. Remove secrets from logs before sharing.
