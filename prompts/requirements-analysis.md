# Requirements analysis

> Category: Planning · Level: beginner → advanced · Status: **Untested** (conceptual; review the output yourself)

## Objective
Turn a vague product idea into testable requirements, surfaced assumptions and open questions, before any code is written.

## Required inputs
- `{{IDEA}}`: the idea in a few sentences
- `{{USERS}}`: who uses it and what job they are trying to get done
- `{{CONTEXT}}`: existing systems, team size, deadline, budget limits

## Constraints
- Do not invent requirements; label every assumption as an assumption.
- Separate must-have from nice-to-have. Keep the MVP to what can ship in `{{TIMEBOX}}`.

## Prompt
```text
You are helping me analyse requirements. Do NOT write code.

Idea: {{IDEA}}
Users and jobs-to-be-done: {{USERS}}
Context and constraints: {{CONTEXT}}
Timebox for the first release: {{TIMEBOX}}

Produce:
1. A one-paragraph problem statement.
2. User stories in the form "As a <role> I want <capability> so that <outcome>", each with 2-4 acceptance criteria written as verifiable Given/When/Then statements.
3. Non-functional requirements (security, privacy, performance, accessibility, operability) with measurable targets where possible.
4. An "Assumptions" list and an "Open questions" list. Ask me the 5 questions whose answers would change the design the most.
5. An MVP cut: what is in, what is explicitly out, and why.
6. The top 5 risks and one cheap experiment for each.

If anything is ambiguous, ask before guessing.
```

## Deliverables
A requirements document in Markdown: problem statement, stories with acceptance criteria, NFRs, assumptions, open questions, MVP cut, risks.

## Validation
- Every acceptance criterion can be turned into a test without further interpretation.
- You (the human) answered the open questions and removed or confirmed each assumption.
- A teammate not involved can explain the MVP scope from the document alone.

## Safety
Do not paste confidential customer data or secrets into the prompt. Treat the output as a draft; a human owns the decisions.
