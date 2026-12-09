# Legacy application modernization plan

> Category: Modernization · Level: advanced · Status: **Untested**

## Objective
Plan an incremental, reversible modernization of a legacy system, protected by characterization tests, rather than a big-bang rewrite.

## Required inputs
- `{{SYSTEM_DESCRIPTION}}`, `{{REPO_PATH}}`
- `{{TARGET_STATE}}`: desired stack or outcome
- `{{BUSINESS_CRITICAL_FLOWS}}`: flows that must not break
- `{{DOWNTIME_TOLERANCE}}`

## Constraints
- Preserve behaviour first, improve second. Every step independently deployable and reversible.
- No changes to production data without a tested backup and rollback.

## Prompt
```text
Plan the modernization of {{SYSTEM_DESCRIPTION}} in {{REPO_PATH}} toward {{TARGET_STATE}}. Business-critical flows: {{BUSINESS_CRITICAL_FLOWS}}. Downtime tolerance: {{DOWNTIME_TOLERANCE}}.

1. Inventory: runtime/framework versions, end-of-life status (verify against official sources), dependencies, data stores, integrations, undocumented behaviour. Cite files.
2. Identify seams where old and new can coexist (strangler pattern, adapters, feature flags).
3. Propose characterization tests for each critical flow that capture current behaviour BEFORE any change.
4. Break the work into small steps ordered by risk and value. For each: goal, change, tests, deploy method, rollback, and a measurable done-criterion.
5. Identify data migration steps with verification queries and rollback.
6. Estimate uncertainty honestly and list what a spike must answer first.
Do not change code yet.
```

## Deliverables
Inventory, seam map, characterization-test list, ordered step plan with rollback per step, spike list.

## Validation
- Characterization tests are written and green against the unmodified system before step one.
- End-of-life dates and upgrade paths are confirmed in official documentation.
- Each step is rehearsed in staging with rollback.

## Safety
Work on a copy or branch; never run migrations against production from an agent session. Keep customer data out of prompts.
