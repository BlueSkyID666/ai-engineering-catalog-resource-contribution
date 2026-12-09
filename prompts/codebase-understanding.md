# Codebase understanding (onboarding map)

> Category: Existing code · Level: beginner → advanced · Status: **Untested**

## Objective
Build an accurate, evidence-based map of an unfamiliar codebase without changing it.

## Required inputs
- `{{REPO_PATH}}`: the repository (read-only access is enough)
- `{{QUESTION}}`: what you need to learn or change
- `{{RUN_COMMANDS}}`: how to run the app and tests, if known

## Constraints
- Read-only: no edits, no installs, no network calls unless you approve.
- Every claim must cite a file path and line range. Mark inferences as inferences.

## Prompt
```text
Explore {{REPO_PATH}} read-only. Goal: {{QUESTION}}.

1. Identify the languages, frameworks, entry points and how the app is started (cite files).
2. Describe the main modules and their dependencies. Draw a Mermaid diagram.
3. Trace one representative request or job end to end (route -> handler -> data access -> response), citing file:line at each step.
4. Find where authentication, authorization, configuration, logging and error handling live.
5. Report the test setup and the commands to run tests. If you cannot determine it, say so.
6. List risky areas: no tests, large files, duplicated logic, TODO/FIXME clusters, secrets handling.
7. Propose a safe first change for the goal, with the files you would touch and how you would test it. Do not make the change.
Separate facts (with citations) from guesses.
```

## Deliverables
`docs/onboarding-map.md` content: architecture summary, diagram, traced flow, risk list, proposed first change.

## Validation
- Spot-check five citations by opening the files.
- Run the documented test command yourself and confirm the baseline result.
- A teammate can follow the map to find where a given feature lives.

## Safety
Do not let the agent execute unknown scripts or read `.env`/secret files. Exclude credentials from context.
