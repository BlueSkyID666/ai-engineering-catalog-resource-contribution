# Test generation

> Category: Testing · Level: beginner → advanced · Status: **Untested**

## Objective
Add meaningful tests that pin down current or intended behaviour, including edge cases, and prove they can fail.

## Required inputs
- `{{TARGET}}`: file, function or feature to test
- `{{TEST_FRAMEWORK}}` and how to run it: `{{TEST_COMMAND}}`
- `{{BEHAVIOUR_SPEC}}`: intended behaviour or acceptance criteria

## Constraints
- Test behaviour through public interfaces, not private implementation details.
- No tests that always pass, depend on real network/clock/randomness, or hit production services.

## Prompt
```text
Write tests for {{TARGET}} using {{TEST_FRAMEWORK}}. Run them with: {{TEST_COMMAND}}.
Intended behaviour: {{BEHAVIOUR_SPEC}}

1. First read the existing tests and follow their style and helpers.
2. List the behaviours and edge cases (empty/null, boundaries, invalid input, error paths, permissions, concurrency if relevant) and map each to a test.
3. Write the tests. Use fakes or stubs for external services and time.
4. Run them. They must pass on the current correct code.
5. Mutation check: introduce 2-3 deliberate bugs in {{TARGET}} one at a time and confirm at least one test fails each time. Then revert the bugs.
6. Report coverage gaps you could not close and why.
Do not modify production code except to make it testable, and explain any such change.
```

## Deliverables
New test files, the command output, a table of behaviours -> tests, notes on gaps.

## Validation
- All new tests pass; deliberately broken code makes them fail.
- Full suite still passes; tests are deterministic over repeated runs.

## Safety
Use test fixtures, never real customer data. Do not point integration tests at production.
