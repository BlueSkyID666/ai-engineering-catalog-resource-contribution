// Tool registry. Every tool declares a risk level: "read" runs automatically, "write" needs human approval.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, relative, isAbsolute, dirname, sep } from 'node:path';

// Resolve a model-supplied path inside the sandbox root, or throw. Blocks absolute paths and "..".
export function insideSandbox(root, p) {
  const base = resolve(root);
  const full = resolve(base, p);
  const rel = relative(base, full);
  if (isAbsolute(p) || rel === '' || rel.startsWith('..' + sep) || rel === '..') throw new Error('path is outside the sandbox');
  return full;
}

const pathProblem = (root, p) => { try { insideSandbox(root, p); return null; } catch (e) { return e.message; } };
const isStr = (v) => typeof v === 'string' && v.length > 0 && v.length < 10_000;

export function fileTools(root) {
  return {
    read_file: {
      risk: 'read',
      description: 'Read a UTF-8 text file inside the sandbox.',
      validate: (a) => (isStr(a?.path) ? pathProblem(root, a.path) : 'path must be a non-empty string'),
      run: (a) => readFileSync(insideSandbox(root, a.path), 'utf8').slice(0, 20_000),
    },
    write_file: {
      risk: 'write',
      description: 'Create or overwrite a text file inside the sandbox. Requires human approval.',
      validate: (a) => (isStr(a?.path) && typeof a?.content === 'string' && a.content.length < 100_000 ? pathProblem(root, a.path) : 'path and content must be strings'),
      run: (a) => { const f = insideSandbox(root, a.path); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, a.content); return `wrote ${a.content.length} characters to ${a.path}`; },
    },
  };
}
