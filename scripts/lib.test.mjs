import test from 'node:test';
import assert from 'node:assert/strict';
import { load, schemaErrors, duplicates, qualityProblems } from './lib.mjs';

const schema = load('data/resources.schema.json');
const base = { id: 'x-tool', name: 'X Tool', type: 'tool', category: 'mcp', summary: 'A sufficiently long summary for testing.', url: 'https://example.org/x', openSource: false, cost: 'see-vendor', level: ['beginner'], status: 'active', lastVerified: '2026-12-09' };
const wrap = (...resources) => ({ schemaVersion: 1, resources });

test('real data passes schema, duplicate and quality checks', () => {
  const d = load('data/resources.json');
  assert.deepEqual(schemaErrors(d, schema), []);
  assert.deepEqual(duplicates(d.resources), []);
  assert.deepEqual(qualityProblems(d.resources), []);
});
test('schema rejects missing fields and non-https urls', () => {
  assert.ok(schemaErrors(wrap({ ...base, url: 'http://example.org' }), schema).length > 0);
  const { summary, ...noSummary } = base;
  assert.ok(schemaErrors(wrap(noSummary), schema).length > 0);
});
test('open-source entries must name a repo; archived entries must explain', () => {
  assert.ok(schemaErrors(wrap({ ...base, openSource: true }), schema).length > 0);
  assert.ok(schemaErrors(wrap({ ...base, status: 'archived' }), schema).length > 0);
});
test('duplicates are detected by id, name, normalized url and repo', () => {
  const a = { ...base, repo: 'https://github.com/o/r' };
  const b = { ...base, id: 'y-tool', name: 'x tool', url: 'https://www.example.org/x/#frag', repo: 'https://github.com/O/R' };
  const found = duplicates([a, b]).join('\n');
  for (const k of ['name', 'url', 'repo']) assert.match(found, new RegExp(`duplicate ${k}`));
});
test('quality rules block price claims and future dates', () => {
  assert.ok(qualityProblems([{ ...base, summary: 'Costs $20 per month for everything.' }]).length > 0);
  assert.ok(qualityProblems([{ ...base, lastVerified: '2999-01-01' }]).length > 0);
  assert.ok(qualityProblems([{ ...base, cost: 'free-software', openSource: false }]).length > 0);
});
