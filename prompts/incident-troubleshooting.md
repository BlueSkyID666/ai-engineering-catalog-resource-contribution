# Production incident troubleshooting

> Category: Operations · Level: advanced · Status: **Untested**

## Objective
Triage and diagnose a production incident quickly using evidence, while keeping a human in charge of every change to production.

## Required inputs
- `{{SYMPTOMS}}`, start time, and affected users/regions
- `{{RECENT_CHANGES}}`: deploys, config, migrations, traffic changes
- `{{TELEMETRY}}`: sanitized logs, metrics, traces (paste excerpts)
- `{{RUNBOOKS}}`: relevant runbooks

## Constraints
- **Read-only analysis.** The agent proposes; a human executes any production action.
- Prefer reversible mitigations (rollback, feature flag, scale up) before fixes.

## Prompt
```text
We have a production incident. Help me triage. You will not run commands against production.

Symptoms: {{SYMPTOMS}}
Recent changes: {{RECENT_CHANGES}}
Telemetry: {{TELEMETRY}}
Runbooks: {{RUNBOOKS}}

1. Summarize impact and severity in two lines; state what is unknown.
2. Build a timeline correlating the symptoms with recent changes.
3. List ranked hypotheses with the evidence for and against each, and the single fastest check for each.
4. Recommend the safest immediate mitigation and how to verify it worked and how to undo it.
5. List what to capture now for the postmortem (logs, metrics, timestamps) before it is lost.
6. Draft a status update for stakeholders (facts only, no speculation presented as fact).
After mitigation, draft a blameless postmortem outline: timeline, root cause, contributing factors, detection gap, action items with owners.
```

## Deliverables
Triage summary, timeline, ranked hypotheses with checks, mitigation with verify/undo steps, stakeholder update, postmortem outline.

## Validation
- Each hypothesis is confirmed or rejected by a real check, not by the model's reasoning alone.
- Mitigation effect is verified in metrics; rollback path tested or known.

## Safety
Remove PII, tokens and customer data from pasted telemetry. Never give an agent production write access during an incident.
