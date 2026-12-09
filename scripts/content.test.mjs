import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { ROOT } from './lib.mjs';

const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const mdIn = (d) => readdirSync(join(ROOT, d)).filter((f) => f.endsWith('.md') && f !== 'README.md');
const heads = (s) => [...s.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());

const PROMPT = ['Objective', 'Required inputs', 'Constraints', 'Prompt', 'Deliverables', 'Validation', 'Safety'];
const FLOW = ['Purpose', 'Prerequisites', 'Steps', 'Human approval checkpoints', 'Commands and examples', 'Expected artifacts', 'Testing and validation', 'Common failure modes', 'Recovery and rollback'];

for (const [dir, required] of [['prompts', PROMPT], ['workflows', FLOW]]) {
  test(`${dir}: every file has required sections, a status label, and is listed in the index`, () => {
    const index = read(`${dir}/README.md`);
    for (const f of mdIn(dir)) {
      const text = read(`${dir}/${f}`);
      for (const h of required) assert.ok(heads(text).includes(h), `${dir}/${f} missing "## ${h}"`);
      assert.match(text, /Status: \*\*Untested\*\*|Status: \*\*Verified\*\*/, `${dir}/${f} needs an explicit Status label`);
      assert.ok(index.includes(`(${f})`), `${dir}/${f} not linked from ${dir}/README.md`);
    }
  });
}

function allFiles(d, out = []) {
  for (const f of readdirSync(d)) {
    if (['.git', 'node_modules'].includes(f)) continue;
    const p = join(d, f);
    statSync(p).isDirectory() ? allFiles(p, out) : out.push(p);
  }
  return out;
}

test('all relative Markdown links resolve to existing files', () => {
  const bad = [];
  for (const f of allFiles(ROOT).filter((f) => f.endsWith('.md'))) {
    const text = readFileSync(f, 'utf8').replace(/```[\s\S]*?```/g, '');
    for (const m of text.matchAll(/\]\((?!https?:|mailto:|#)([^)\s]+)\)/g)) {
      const target = resolve(dirname(f), m[1].split('#')[0]);
      if (m[1].startsWith('../../issues')) continue; // GitHub UI route used in CONTRIBUTING
      if (!existsSync(target)) bad.push(`${f.replace(ROOT, '')} -> ${m[1]}`);
    }
  }
  assert.deepEqual(bad, []);
});

test('no credential-shaped strings are committed', () => {
  const patterns = [/sk-[A-Za-z0-9_-]{20,}/, /ghp_[A-Za-z0-9]{30,}/, /gho_[A-Za-z0-9]{30,}/, /AKIA[0-9A-Z]{16}/, /AIza[0-9A-Za-z_-]{30,}/, /-----BEGIN [A-Z ]*PRIVATE KEY-----/, /xox[baprs]-[A-Za-z0-9-]{10,}/];
  const hits = [];
  for (const f of allFiles(ROOT).filter((f) => !/\.(png|jpg|ico)$/.test(f) && !f.endsWith('package-lock.json'))) {
    const t = readFileSync(f, 'utf8');
    for (const p of patterns) if (p.test(t)) hits.push(`${f.replace(ROOT, '')} matches ${p}`);
  }
  assert.deepEqual(hits, []);
});

test('JSON templates and SVG banner are well-formed', () => {
  JSON.parse(read('templates/mcp.example.json'));
  const svg = read('assets/banner.svg');
  assert.match(svg, /<title[^>]*>.*Awesome AI Engineering/s);
  assert.match(svg, /<desc/);
});
