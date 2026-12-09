#!/usr/bin/env node
import { load, schemaErrors, duplicates, qualityProblems } from './lib.mjs';
const data = load('data/resources.json');
const problems = [
  ...schemaErrors(data, load('data/resources.schema.json')),
  ...(Array.isArray(data.resources) ? [...duplicates(data.resources), ...qualityProblems(data.resources)] : []),
];
if (problems.length) { console.error(problems.map((p) => `  ✗ ${p}`).join('\n')); console.error(`\n${problems.length} problem(s).`); process.exit(1); }
console.log(`✓ data/resources.json valid: ${data.resources.length} resources, no duplicates.`);
