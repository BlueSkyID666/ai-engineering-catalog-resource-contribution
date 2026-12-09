# AGENTS.md (template)

> Copy to your repository root and replace every `{{PLACEHOLDER}}`. [AGENTS.md](https://agents.md/) is an open format read by many coding agents. Keep it short and specific: only what an agent cannot infer from the code. Claude Code reads `CLAUDE.md`; see [CLAUDE.md template](CLAUDE.md) for importing this file.

## Project
{{ONE_SENTENCE_WHAT_THIS_PROJECT_IS}}. Stack: {{LANGUAGES_AND_FRAMEWORKS}}.

## Commands (run these; they must pass before you finish)
- Install: `{{INSTALL_COMMAND}}`
- Dev server: `{{DEV_COMMAND}}`
- Test (all): `{{TEST_COMMAND}}`
- Test (single file): `{{SINGLE_TEST_COMMAND}}`
- Lint / format: `{{LINT_COMMAND}}`
- Type check / build: `{{BUILD_COMMAND}}`

## Layout
- `{{SRC_DIR}}/`: {{WHAT_LIVES_HERE}}
- `{{TEST_DIR}}/`: tests mirror the source layout
- `{{DOCS_DIR}}/`: architecture notes and ADRs

## Conventions
- {{NAMING_AND_STYLE_RULES_NOT_ENFORCED_BY_THE_LINTER}}
- Prefer small, focused changes. Do not refactor unrelated code.
- Add or update tests for every behaviour change. A bug fix starts with a failing test.
- Follow the existing patterns in `{{EXAMPLE_FILE}}`.

## Boundaries
- **Ask first** before: adding dependencies, changing database schema or migrations, changing public API contracts, touching CI/CD or deployment config.
- **Never:** commit secrets or `.env` files, edit generated files by hand (`{{GENERATED_PATHS}}`), run destructive commands against shared or production resources, disable tests or linters to make a check pass.

## Security
- Validate all external input. Use parameterized queries. Do not log secrets or personal data.
- Authentication/authorization changes require explicit human review.

## Definition of done
Tests and linters pass; docs updated; no new warnings; diff contains only intended changes; summary lists what was verified and what was not.
