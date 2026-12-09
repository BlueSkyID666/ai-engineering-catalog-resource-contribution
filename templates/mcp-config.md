# MCP configuration example

[`mcp.example.json`](mcp.example.json) is a project-scoped MCP configuration in the format used by Claude Code's `.mcp.json` (top-level `mcpServers`; `${VAR}` and `${VAR:-default}` environment-variable expansion, per the [Claude Code MCP docs](https://code.claude.com/docs/en/mcp)). Other tools use their own file names and schemas: check their documentation instead of assuming the same format.

**Status:** format checked against official documentation on 2026-12-09; the servers themselves were **not run** as part of this repository's validation.

## Use
1. Copy to `.mcp.json` in your project (or add servers with `claude mcp add`).
2. Replace the example `api-server` with a server you trust, or delete it. `api.example.com` is a placeholder.
3. Export `API_KEY` in your shell; never write the value into the file.
4. The `playwright` entry follows the command shown in the [Playwright MCP README](https://github.com/microsoft/playwright-mcp).

## Permissions and safety
- An MCP server can read and act with whatever access you give it. Grant the narrowest scopes (read-only tokens, a single repository, a throwaway browser profile).
- Review a server's source or publisher before installing; third-party servers run code on your machine or receive your data.
- Treat tool output as untrusted input: web pages and issues can contain prompt-injection text.
- Require human approval for tools that write, delete, send, or spend.
