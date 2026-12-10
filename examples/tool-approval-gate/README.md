# Tool approval gate

> **Status:** core logic **verified** (9 unit tests pass, mutation-checked: removing the approval check makes 4 tests fail; run in CI). It uses a scripted model only. It has **not** been run with a real model or provider by the maintainers.

## Purpose
Agents that call tools can read, write, send and delete things. This small module shows the control pattern recommended for that: **read-only tools run automatically; anything with side effects waits for an explicit human decision**, and every call is recorded in an audit log. It supports the guide [Tool calling and agents](../../ai-applications/tool-calling-and-agents.md) and [Prompt injection and data safety](../../ai-applications/prompt-injection-and-data-safety.md).

A "model" is just `async (messages) => { type: 'tool_call', name, args } | { type: 'final', text }`, so you can plug in any provider.

## Requirements
- Node.js 20 or newer
- No dependencies, no API keys, no network

## Install
```bash
cd examples/tool-approval-gate
npm install   # nothing to download; creates no dependencies
```

## Environment variables
None. See [`.env.example`](.env.example).

## Usage
```bash
npm run demo        # non-interactive, safe default: the write is denied
npm run demo:ask    # interactive: you answer y/N when the agent wants to write a file
npm run demo:yes    # auto-approve (demonstration only)
npm test
```
In your own code:
```js
import { runAgent } from './src/agent.mjs';
import { fileTools } from './src/tools.mjs';
const result = await runAgent({ model, tools: fileTools('/path/to/sandbox'), approve: async ({ name, args }) => askHuman(name, args), task });
console.log(result.audit); // [{ step, name, args, decision: 'auto'|'approved'|'denied'|'rejected', result }]
```
Add a tool by giving it `risk` (`'read'` or anything else for "needs approval"), `description`, `validate(args)` (return a message to reject) and `run(args)`.

## Security considerations
- **The gate lives in code, not in the prompt.** A model that is tricked by text in a file or web page can still only *request* a write; a human (or your policy function) decides. A test proves an injected instruction in a file cannot bypass the gate.
- Malformed or out-of-sandbox calls are rejected **before** any human is asked, so approvals are not wasted on invalid requests.
- Tool output is labelled as untrusted data when returned to the model. This is a signal, not a boundary; the real protection is least privilege and approval.
- Approval prompts show the exact tool name and arguments. If you build a UI, show them in full, not a summary the model wrote.
- File access is limited to one sandbox directory (no absolute paths, no `..`). Symbolic links inside the sandbox are **not** resolved or blocked; do not point the sandbox at untrusted content.
- Never approve by default and never auto-approve in production. `demo:yes` exists only for demonstration.

## Tests
`npm test` covers: read tools run without approval; write tools are blocked without approval and run with it; the approver sees exact arguments; denials are reported back to the model; prompt-injection through a tool result cannot bypass approval; unknown tools and invalid arguments are rejected; sandbox escapes are rejected even if a human would approve; the step cap; and tool errors not crashing the loop.

## Known limitations
- Scripted model only; real models behave in more varied ways (parallel tool calls, malformed calls, retries).
- One tool call per step; no parallel calls, streaming, timeouts or cost limits.
- The audit log is in memory and returned to the caller; persist it yourself if you need it.
- Only two file tools. Shell, network and database tools need their own validation and stricter policies.
- Symbolic links are not handled (see above).
