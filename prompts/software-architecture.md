# Software architecture proposal

> Category: Architecture · Level: intermediate → advanced · Status: **Untested**

## Objective
Get two or three realistic architecture options with explicit trade-offs, and a recorded decision, instead of a single confident answer.

## Required inputs
- `{{REQUIREMENTS}}`: requirements doc or key stories and NFRs
- `{{STACK_CONSTRAINTS}}`: languages, frameworks, hosting you must or must not use
- `{{TEAM}}`: team size and skills
- `{{SCALE}}`: expected users, data size, traffic shape

## Constraints
- Prefer the simplest architecture that meets the stated NFRs (a modular monolith is a valid answer).
- No technology without a stated reason tied to a requirement.

## Prompt
```text
Act as a pragmatic software architect. Do not write implementation code.

Requirements: {{REQUIREMENTS}}
Stack constraints: {{STACK_CONSTRAINTS}}
Team: {{TEAM}}
Expected scale: {{SCALE}}

1. Propose 2-3 architecture options. For each: components and responsibilities, data flow, data storage, deployment shape, and how it handles authentication, authorization, failure and observability.
2. Compare options in a table against: complexity, delivery speed, operability, cost drivers, security surface, and how hard it is to change later.
3. Recommend one option and state the conditions under which you would change your recommendation.
4. List the 5 riskiest assumptions and how to test each cheaply.
5. Write an Architecture Decision Record (context, decision, consequences, alternatives rejected).
6. Draw the main flow as a Mermaid diagram.
```

## Deliverables
Options table, recommendation, risk list, ADR, Mermaid diagram.

## Validation
- Each component maps to at least one requirement; each NFR maps to a mechanism.
- A spike or prototype is planned for the riskiest assumption before committing.
- A human reviewer who owns operations signs off on the deployment shape.

## Safety
Do not share production topology, credentials or customer data. Verify any cited product limits against official documentation.
