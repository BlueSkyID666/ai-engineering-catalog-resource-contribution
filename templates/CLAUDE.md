# CLAUDE.md (template)

> Copy to your repository root. Claude Code loads `CLAUDE.md` as project instructions. The official docs advise keeping each file under about 200 lines and moving path-specific guidance into scoped rules. Verify details against the current [Claude Code memory docs](https://code.claude.com/docs/en/memory).

If you already maintain an `AGENTS.md` for other tools, import it instead of duplicating it, then add Claude-specific notes below:

```markdown
@AGENTS.md

## Claude Code
- Use plan mode for changes that touch more than {{N}} files or any database migration.
- Run `{{TEST_COMMAND}}` after each change and show me the result before saying a task is complete.
- Prefer editing existing files; do not create new documentation files unless asked.
```

If you do **not** use AGENTS.md, put the content of [AGENTS.md template](AGENTS.md) directly in `CLAUDE.md`.

## Tips
- Write instructions as verifiable rules ("run `X` before finishing"), not vague goals ("write good code").
- Never put secrets in this file; it is committed.
- Review and prune it periodically; stale instructions reduce quality.
