#!/usr/bin/env node
// Link checker. Usage:
//   node scripts/check-links.mjs --data            check every URL in data/*.json
//   node scripts/check-links.mjs --file urls.txt   check URLs listed one per line
//   node scripts/check-links.mjs --md              check external links in all *.md files
// Exit code 1 only for HARD failures (404/410/DNS) after retries.
// 401/403/429/5xx/timeouts are reported as "unverified" and never fail the run
// (a single transient error must not cause a resource to be removed).
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const args = process.argv.slice(2);
const TIMEOUT_MS = 20000, RETRIES = 2, CONCURRENCY = 8;

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    if (['.git', 'node_modules'].includes(f)) continue;
    const p = join(dir, f);
    statSync(p).isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
}
const urlRe = /https?:\/\/[^\s)<>"'\]]+/g;
const clean = (u) => u.replace(/[.,;:]+$/, '');

function collect() {
  const set = new Set();
  if (args.includes('--file')) {
    readFileSync(args[args.indexOf('--file') + 1], 'utf8').split('\n').map((s) => s.trim()).filter(Boolean).forEach((u) => set.add(u));
  }
  if (args.includes('--data')) {
    for (const f of walk(join(ROOT, 'data')).filter((f) => extname(f) === '.json' && !f.includes('schema'))) {
      (readFileSync(f, 'utf8').match(urlRe) || []).forEach((u) => set.add(clean(u)));
    }
  }
  if (args.includes('--md')) {
    for (const f of walk(ROOT).filter((f) => extname(f) === '.md')) {
      (readFileSync(f, 'utf8').match(urlRe) || []).forEach((u) => set.add(clean(u)));
    }
  }
  return [...set].filter((u) => !/example\.(com|org)|localhost|127\.0\.0\.1/.test(u)).sort();
}

async function probe(url) {
  let last;
  for (let i = 0; i <= RETRIES; i++) {
    try {
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), TIMEOUT_MS);
      let r = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: ctl.signal, headers: { 'user-agent': 'awesome-ai-engineering-link-check' } });
      if (r.status === 405 || r.status === 403 || r.status === 400) {
        r = await fetch(url, { method: 'GET', redirect: 'follow', signal: ctl.signal, headers: { 'user-agent': 'awesome-ai-engineering-link-check' } });
      }
      clearTimeout(t);
      last = { url, status: r.status, final: r.url };
      if (r.status < 400) return { ...last, result: 'ok' };
      if (r.status === 404 || r.status === 410) { if (i === RETRIES) return { ...last, result: 'broken' }; }
      else if (r.status === 429) { await new Promise((s) => setTimeout(s, 3000 * (i + 1))); }
    } catch (e) {
      last = { url, status: 0, final: '', error: e.cause?.code || e.name };
      if (e.cause?.code === 'ENOTFOUND' && i === RETRIES) return { ...last, result: 'broken' };
    }
    await new Promise((s) => setTimeout(s, 1000 * (i + 1)));
  }
  return { ...last, result: 'unverified' };
}

const urls = collect();
if (!urls.length) { console.error('No URLs to check (use --data, --md or --file).'); process.exit(2); }
const results = []; let idx = 0;
await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  while (idx < urls.length) { const u = urls[idx++]; results.push(await probe(u)); }
}));
results.sort((a, b) => a.url.localeCompare(b.url));
for (const r of results) {
  const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
  const offsite = r.final && host(r.final) !== host(r.url);
  const moved = r.final && r.final !== r.url ? `  -> ${offsite ? 'OFFSITE ' : ''}${r.final}` : '';
  console.log(`${r.result.padEnd(10)} ${String(r.status).padEnd(4)} ${r.url}${r.error ? ' (' + r.error + ')' : ''}${moved}`);
}
const c = (k) => results.filter((r) => r.result === k).length;
const off = results.filter((r) => r.final && new URL(r.final).hostname.replace(/^www\./, '') !== new URL(r.url).hostname.replace(/^www\./, '')).length;
if (off) console.log(`\nwarning: ${off} link(s) redirect to a different host. Review them: the destination may not be what the entry claims.`);
console.log(`\nchecked=${results.length} ok=${c('ok')} unverified=${c('unverified')} broken=${c('broken')}`);
process.exit(c('broken') ? 1 : 0);
