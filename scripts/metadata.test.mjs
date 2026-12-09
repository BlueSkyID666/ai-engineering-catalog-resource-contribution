import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { load, ROOT } from './lib.mjs';

const m = load('data/repo-metadata.json');
const read = (p) => readFileSync(ROOT + p, 'utf8');

test('GitHub topics follow documented rules (checked 2026-12-09): <=20, lowercase/digits/hyphens, <=50 chars, unique', () => {
  assert.ok(m.topics.length <= 20);
  assert.equal(new Set(m.topics).size, m.topics.length);
  for (const t of m.topics) { assert.match(t, /^[a-z0-9-]+$/); assert.ok(t.length <= 50); }
});
test('description is concise and makes no unsupported claims about unbuilt content', () => {
  assert.ok(m.description.length <= 300, 'GitHub description limit not verified from docs; stay conservative');
  assert.doesNotMatch(m.description, /\b(RAG|roadmap|best|#1|guaranteed)\b/i);
});
test('topics for content that does not exist yet are not applied', () => {
  for (const t of m.topicsWhenContentExists) assert.ok(!m.topics.includes(t), `${t} listed before content exists`);
});
test('brand and founder attribution are consistent across README, AGENTS.md and banner', () => {
  assert.match(read('README.md'), new RegExp(m.projectTitle));
  assert.match(read('README.md'), new RegExp(m.founder.replace('.', '\\.')));
  assert.match(read('AGENTS.md'), new RegExp(m.founder.replace('.', '\\.')));
  assert.match(read('assets/banner.svg'), new RegExp(m.brand));
  assert.match(read('assets/banner.svg'), /Learn\.\s+Build\.\s+Ship\./);
});

test('licence files exist and README points to them', () => {
  assert.match(read('LICENSE'), /MIT License/);
  assert.match(read('LICENSE-CONTENT'), /Attribution 4\.0 International/);
  assert.match(read('LICENSING.md'), /CC BY 4\.0/);
  assert.match(read('README.md'), /\[MIT\]\(LICENSE\)/);
  assert.equal(JSON.parse(read('package.json')).license, 'MIT');
});
