# Database schema design and review

> Category: Data · Level: intermediate · Status: **Untested**

## Objective
Design (or critique) a relational schema that is correct, migratable and indexed for the real queries.

## Required inputs
- `{{DOMAIN}}`: entities and rules in plain language
- `{{DATABASE}}`: engine and version (for example PostgreSQL, MySQL)
- `{{KEY_QUERIES}}`: the 5-10 queries or screens that must be fast
- `{{EXISTING_SCHEMA}}`: optional DDL or migrations

## Constraints
- Enforce integrity in the database (keys, NOT NULL, CHECK, unique constraints), not only in application code.
- Multi-tenant data must carry a tenant key on every tenant-owned table.
- Every change ships as a reversible migration.

## Prompt
```text
You are a database engineer. Database: {{DATABASE}}.
Domain: {{DOMAIN}}
Key queries: {{KEY_QUERIES}}
Existing schema (may be empty): {{EXISTING_SCHEMA}}

1. Propose tables, columns with types, primary/foreign keys, unique and CHECK constraints, and delete behaviour. Explain each non-obvious choice.
2. For every key query, show the SQL and the index that supports it. Say what you would check with EXPLAIN.
3. Identify normalization trade-offs, soft-delete/audit needs, and tenant isolation approach.
4. Provide forward AND rollback migration scripts, and a plan for backfilling existing data without long locks.
5. List data-integrity risks and PII columns that need protection.
Do not run anything against a real database.
```

## Deliverables
DDL, index list with the query each supports, migration up/down scripts, risk notes.

## Validation
- Apply migrations up and down on a disposable database and run the key queries.
- Run `EXPLAIN` on each key query with realistic data volume.
- Check constraints actually reject bad data (write tests that try).

## Safety
Never point the agent at a production database or paste real rows. Back up before any migration; test rollback first.
