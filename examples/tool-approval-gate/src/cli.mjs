#!/usr/bin/env node
// Offline demo: a scripted "model" reads a file, then asks to write one. You decide whether the write happens.
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { runAgent } from './agent.mjs';
import { fileTools } from './tools.mjs';

const mode = process.argv.includes('--approve') ? process.argv[process.argv.indexOf('--approve') + 1] : 'ask';
if (!['yes', 'no', 'ask'].includes(mode)) { console.error('usage: cli.mjs --approve yes|no|ask'); process.exit(2); }

const dir = mkdtempSync(join(tmpdir(), 'tool-approval-demo-'));
writeFileSync(join(dir, 'todo.txt'), 'buy milk\nwrite tests\n');
const replies = [
  { type: 'tool_call', name: 'read_file', args: { path: 'todo.txt' } },
  { type: 'tool_call', name: 'write_file', args: { path: 'summary.txt', content: 'Two tasks: buy milk, write tests.\n' } },
  { type: 'final', text: 'Finished.' },
];
const model = async () => replies.shift();

const rl = mode === 'ask' ? createInterface({ input: process.stdin, output: process.stdout }) : null;
const approve = async ({ name, args }) => {
  console.log(`\nThe agent wants to run: ${name} ${JSON.stringify(args)}`);
  if (mode !== 'ask') { console.log(`(auto-answer: ${mode})`); return mode === 'yes'; }
  return /^y(es)?$/i.test((await rl.question('Allow? [y/N] ')).trim());
};

const r = await runAgent({ model, tools: fileTools(dir), approve, task: 'Summarise todo.txt into summary.txt' });
rl?.close();
console.log(`\nSandbox: ${dir}\nAudit log:`);
for (const a of r.audit) console.log(`  step ${a.step}: ${a.name} -> ${a.decision}`);
