#!/usr/bin/env node
// Builds the static website into dist/ from the SAME sources as the repository (data/*.json and Markdown).
// No framework, no runtime dependencies in the output, no external scripts or fonts, no tracking.
//   node scripts/build-site.mjs [--out dist] [--url https://example.github.io/repo/]
import { readFileSync, writeFileSync, mkdirSync, readdirSync, cpSync, rmSync, existsSync, statSync } from 'node:fs';
import { join, posix, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Marked } from 'marked';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const REPO = 'https://github.com/rajucs/shiporix-ai-engineering-toolkit';
const DEFAULT_URL = 'https://rajucs.github.io/shiporix-ai-engineering-toolkit/';
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const NAV = [['tools/', 'Tools'], ['prompts/', 'Prompts'], ['workflows/', 'Workflows'], ['ai-applications/', 'AI apps'], ['templates/', 'Templates'], ['learning-paths/', 'Paths'], ['resources/', 'Resources'], ['examples/', 'Examples']];
const CAT = {
  'terminal-agent': 'Terminal coding agents', 'ai-ide': 'AI-powered IDEs and editors', 'open-source-assistant': 'Open-source coding assistants', 'local-model': 'Local models',
  mcp: 'MCP (Model Context Protocol)', 'agent-framework': 'Agent and AI application frameworks', 'browser-automation': 'Browser automation', 'testing-eval': 'Testing and evaluation',
  security: 'Security', standards: 'Standards and configuration', 'ai-apps': 'Building AI applications', git: 'Git and GitHub', fundamentals: 'Fundamentals', architecture: 'Architecture',
  devops: 'DevOps and operations', accessibility: 'Accessibility', 'web-performance': 'Web and performance',
};
const TOOL_ORDER = ['terminal-agent', 'ai-ide', 'open-source-assistant', 'local-model', 'mcp', 'agent-framework', 'browser-automation', 'testing-eval', 'security', 'standards'];
const LEARN_ORDER = ['ai-apps', 'security', 'git', 'fundamentals', 'architecture', 'devops', 'accessibility', 'web-performance', 'standards'];
const ICONS = {
  tools: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  prompts: '<path d="M4 5h16v11H9l-5 4z"/>',
  apps: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  workflows: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="12" r="2"/><circle cx="5" cy="18" r="2"/><path d="M7 6h6a4 4 0 0 1 4 4M7 18h6a4 4 0 0 0 4-4"/>',
  templates: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
  paths: '<path d="M4 20c6 0 4-8 8-8s2-8 8-8"/><circle cx="4" cy="20" r="1.5"/><circle cx="20" cy="4" r="1.5"/>',
  examples: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 10l3 2-3 2M12 15h5"/>',
  resources: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/>',
};
const icon = (k) => `<span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false">${ICONS[k]}</svg></span>`;
const ICON_KEY = { prompts: 'prompts', workflows: 'workflows', 'ai-applications': 'apps', 'learning-paths': 'paths' };
const COST = { 'free-software': 'Free software', 'free-to-read': 'Free to read', 'see-vendor': 'See vendor' };
const DOC_TEMPLATES = new Set(['mcp-config.md']); // guides rendered as documents; every other template is shown raw to copy

// ---------- Markdown ----------
function makeMarkdown(srcPath, links) {
  const m = new Marked({ gfm: true });
  m.use({
    renderer: {
      heading({ tokens, depth, text }) { return `<h${depth} id="${slugify(text)}">${this.parser.parseInline(tokens)}</h${depth}>\n`; },
      link({ href, title, tokens }) {
        const t = this.parser.parseInline(tokens);
        const h = links(srcPath, href);
        const ext = /^https?:/.test(h);
        return `<a href="${esc(h)}"${title ? ` title="${esc(title)}"` : ''}${ext ? ' rel="noopener"' : ''}>${t}</a>`;
      },
      checkbox({ checked }) { return `<span class="box" role="img" aria-label="${checked ? 'Done' : 'To do'}">${checked ? '☑' : '☐'}</span> `; },
      html({ text }) { return esc(text); }, // repository Markdown never needs raw HTML on the site
    },
  });
  return m;
}
const stripFirstH1 = (md) => md.replace(/^# .*\n+/, '');
const firstH1 = (md, fallback) => (md.match(/^# (.+)$/m) || [, fallback])[1].replace(/\(template\)/i, '').trim();
function parseTable(md) {
  const lines = md.split('\n'); const start = lines.findIndex((l) => /^\|/.test(l));
  if (start < 0) return { intro: md, rows: [], outro: '' };
  let end = start; while (end < lines.length && /^\|/.test(lines[end])) end++;
  const rows = lines.slice(start + 2, end).map((l) => l.replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|')));
  return { intro: lines.slice(0, start).join('\n'), rows, outro: lines.slice(end).join('\n') };
}
const mdLink = (cell) => { const m = cell.match(/\[([^\]]+)\]\(([^)]+)\)/); return m ? { text: m[1], href: m[2] } : null; };
const plain = (cell) => cell.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '');

// ---------- Build ----------
export function buildSite({ out = join(ROOT, 'dist'), siteUrl = DEFAULT_URL } = {}) {
  if (!siteUrl.endsWith('/')) siteUrl += '/';
  rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
  const data = JSON.parse(read('data/resources.json')).resources;
  const meta = JSON.parse(read('data/repo-metadata.json'));
  const pages = []; // { path, title, description }
  const search = [];

  // --- collect content ---
  const listMd = (d) => readdirSync(join(ROOT, d)).filter((f) => f.endsWith('.md') && f !== 'README.md').sort();
  const section = (dir) => {
    const idx = read(`${dir}/README.md`); const t = parseTable(idx);
    const byFile = new Map();
    for (const r of t.rows) { const l = mdLink(r[0]); if (l) byFile.set(l.href, r); }
    return { dir, idx, t, byFile, files: listMd(dir) };
  };
  const S = { prompts: section('prompts'), workflows: section('workflows'), paths: section('learning-paths'), apps: section('ai-applications') };
  const tplFiles = readdirSync(join(ROOT, 'templates')).filter((f) => f !== 'README.md').sort();
  const tplIdx = parseTable(read('templates/README.md'));
  const tplDesc = new Map(); for (const r of tplIdx.rows) for (const m of r[0].matchAll(/\]\(([^)]+)\)/g)) tplDesc.set(m[1], plain(r[1]));
  const tplTitle = (f) => (f.endsWith('.md') && !DOC_TEMPLATES.has(f) ? firstH1(read(`templates/${f}`), f) : DOC_TEMPLATES.has(f) ? firstH1(read(`templates/${f}`), f) : f);
  const exIdx = section('examples'); // README index only; code lives on GitHub

  // --- link rewriting from repo-relative Markdown links to site pages or GitHub ---
  const secMap = { prompts: 'prompts', workflows: 'workflows', 'learning-paths': 'learning-paths', 'ai-applications': 'ai-applications' };
  function links(src, href) {
    if (/^(https?:|mailto:)/.test(href)) return href;
    const [target, hash] = href.split('#'); const h = hash ? `#${hash}` : '';
    if (!target) return href;
    const abs = posix.normalize(posix.join(posix.dirname(src), target));
    const p = abs.replace(/\/$/, '');
    const root = '__ROOT__';
    if (p === 'tools/README.md') return `${root}tools/${h}`;
    if (p === 'resources/README.md') return `${root}resources/${h}`;
    if (p === 'templates/README.md') return `${root}templates/${h}`;
    for (const [d, s] of Object.entries(secMap)) {
      if (p === `${d}/README.md`) return `${root}${s}/${h}`;
      const m = p.match(new RegExp(`^${d}/([^/]+)\\.md$`)); if (m) return `${root}${s}/${slugify(m[1])}/${h}`;
    }
    if (p === 'examples/README.md') return `${root}examples/${h}`;
    const tm = p.match(/^templates\/([^/]+)$/); if (tm && tplFiles.includes(tm[1])) return `${root}templates/${slugify(tm[1])}/${h}`;
    const isDir = !/\.[a-z0-9]+$/i.test(posix.basename(p)) || p === '';
    return `${REPO}/${isDir ? 'tree' : 'blob'}/main/${p}${h}`;
  }

  // --- layout ---
  const root = (depth) => '../'.repeat(depth);
  const fill = (html, depth) => html.replaceAll('__ROOT__', root(depth) || './');
  const mark = `<svg class="mark" viewBox="0 0 40 40" width="28" height="28" aria-hidden="true" focusable="false"><circle cx="8" cy="20" r="5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="3 3"/><path d="M13 20h8" stroke="currentColor" stroke-width="2.5"/><circle cx="26" cy="20" r="5" fill="none" stroke="var(--accent)" stroke-width="2.5"/><path d="M23.5 20.5l2 2 3.5-4" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  function page({ path, title, description, body, depth, h1Visible = true, jsonld = '', noindex = false }) {
    const r = root(depth) || './';
    const full = path === '' ? meta.projectTitle : `${title} | Shiporix`;
    const url = siteUrl + path;
    const quick = `<div role="group" aria-label="Browse">${NAV.map(([p, label]) => `<a role="option" id="qo-${p.replace(/\W/g, '')}" href="${r}${p}"><span class="o-main"><strong>${label}</strong></span></a>`).join('')}</div>`;
    const nav = NAV.map(([p, label]) => `<li><a href="${r}${p}"${path.startsWith(p) ? ' aria-current="page"' : ''}>${label}</a></li>`).join('');
    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(url)}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Shiporix">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(siteUrl)}assets/social-preview.png">
<meta property="og:image:alt" content="Shiporix: Open-Source AI Engineering Toolkit. From Vibe Coding to Production-Ready Software.">
<meta name="twitter:card" content="summary_large_image">
<meta name="author" content="${esc(meta.founder)}">
<meta name="theme-color" content="#0A1628">
<link rel="icon" href="${r}assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${r}assets/site.css">
<script>try{var t=localStorage.getItem('shiporix:theme')||'light';document.documentElement.dataset.theme=t}catch(e){}document.documentElement.classList.add('js')</script>
${jsonld ? `<script type="application/ld+json">${jsonld}</script>` : ''}
</head>
<body data-root="${r}">
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap bar">
    <a class="brand" href="${r}" aria-label="Shiporix home">${mark}<span>Shiporix</span></a>
    <button class="icon-btn menu-btn" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span aria-hidden="true">☰</span></button>
    <nav id="nav" aria-label="Main"><ul>${nav}</ul></nav>
    <div class="tools">
      <button class="search-btn" type="button" aria-haspopup="dialog" aria-controls="palette"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><span class="sb-text">Search</span><kbd class="sb-kbd" aria-hidden="true">⌘K</kbd></button>
      <button class="icon-btn theme-btn" type="button" aria-pressed="false" aria-label="Dark theme"><span aria-hidden="true">◐</span></button>
      <a class="gh" href="${REPO}" rel="noopener">GitHub</a>
    </div>
  </div>
</header>
<div id="palette" class="palette" hidden>
  <div class="pal-backdrop" data-close></div>
  <div class="pal-box" role="dialog" aria-modal="true" aria-label="Search Shiporix">
    <div class="pal-top"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
      <label class="sr-only" for="q">Search tools, prompts, workflows and guides</label>
      <input id="q" type="search" role="combobox" aria-expanded="true" aria-controls="results" aria-autocomplete="list" placeholder="Search tools, prompts, workflows, guides…" autocomplete="off" disabled>
      <button class="pal-close" type="button" data-close aria-label="Close search">Esc</button></div>
    <div id="results" class="pal-results" role="listbox" aria-label="Results">${quick}</div>
    <p class="pal-foot"><span><kbd>↑</kbd><kbd>↓</kbd> to move</span><span><kbd>↵</kbd> to open</span><span><kbd>Esc</kbd> to close</span><span id="pal-status" class="sr-only" role="status" aria-live="polite"></span></p>
  </div>
</div>
<main id="main" class="wrap">
${fill(body, depth)}
</main>
<footer class="site-footer"><div class="wrap">
  <p><strong>Shiporix</strong>: ${esc(meta.tagline)} <span class="muted">${esc(meta.brandLine)}</span></p>
  <p class="muted">Created and maintained by ${esc(meta.founder)}. Code and templates: <a href="${REPO}/blob/main/LICENSE" rel="noopener">MIT</a>. Content: <a href="${REPO}/blob/main/LICENSE-CONTENT" rel="noopener">CC BY 4.0</a>. <a href="${REPO}/blob/main/LICENSING.md" rel="noopener">Licensing</a></p>
  <p class="muted"><a href="${REPO}/issues/new/choose" rel="noopener">Suggest a resource or report a correction</a> · <a href="${REPO}/blob/main/CONTRIBUTING.md" rel="noopener">Contribute</a> · <a href="${REPO}/blob/main/SECURITY.md" rel="noopener">Security</a> · No tracking, no cookies.</p>
</div></footer>
<script src="${r}assets/site.js" defer></script>
</body>
</html>
`;
    const file = join(out, path, path.endsWith('.html') ? '' : 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(path.endsWith('.html') ? join(out, path) : file, html);
    if (!noindex) pages.push({ path, title: full, description });
  }

  const dateFmt = (d) => d;
  // --- components ---
  const badge = (txt, cls = '') => `<span class="badge ${cls}">${esc(txt)}</span>`;
  function card(r) {
    const oss = r.openSource === true ? `Open source${r.license ? ` · ${r.license}` : ''}` : r.openSource === false ? 'Not open source' : 'Licence not verified';
    const links = [['Site', r.url], r.docs && r.docs !== r.url ? ['Docs', r.docs] : null, r.repo ? ['Repo', r.repo] : null, r.costUrl ? ['Pricing', r.costUrl] : null].filter(Boolean)
      .map(([t, u]) => `<a href="${esc(u)}" rel="noopener">${t}<span class="sr-only"> for ${esc(r.name)}</span></a>`).join('');
    return `<article class="card" id="r-${esc(r.id)}" data-id="${esc(r.id)}" data-cat="${esc(r.category)}" data-level="${esc(r.level.join(' '))}" data-oss="${r.openSource === true}" data-free="${r.cost !== 'see-vendor'}" data-text="${esc((r.name + ' ' + r.summary + ' ' + r.tags.join(' ')).toLowerCase())}">
  <div class="card-head"><h3>${esc(r.name)}</h3><button class="fav" type="button" aria-pressed="false" aria-label="Favorite ${esc(r.name)}"><span aria-hidden="true">♡</span></button></div>
  ${r.status !== 'active' ? `<p class="status ${r.status}"><strong>${cap(r.status)}.</strong> ${esc(r.notes)}</p>` : ''}
  <p>${esc(r.summary)}</p>
  <p class="badges">${badge(oss, r.openSource ? 'ok' : '')}${badge(COST[r.cost])}${r.level.map((l) => badge(cap(l), 'lvl')).join('')}</p>
  <p class="links">${links}</p>
  ${r.status === 'active' && r.notes ? `<details><summary>Notes</summary><p>${esc(r.notes)}</p></details>` : ''}
  <p class="muted small">Verified ${dateFmt(r.lastVerified)}</p>
</article>`;
  }
  function directory({ types, order, id }) {
    const items = data.filter((r) => types.includes(r.type));
    const cats = order.filter((c) => items.some((r) => r.category === c));
    const groups = cats.map((c) => `<section class="group" data-group="${c}" aria-labelledby="g-${c}"><h2 id="g-${c}">${CAT[c]}</h2><div class="grid">${items.filter((r) => r.category === c).sort((a, b) => a.name.localeCompare(b.name)).map(card).join('')}</div></section>`).join('\n');
    const opts = cats.map((c) => `<option value="${c}">${CAT[c]}</option>`).join('');
    const hasOss = items.some((r) => r.openSource === true);
    const jump = `<nav class="jump" aria-label="Jump to category">${cats.map((c) => `<a href="#g-${c}">${CAT[c]}</a>`).join('')}</nav>`;
    return `${jump}<form class="filters" role="search" aria-label="Filter ${id}" onsubmit="return false">
  <div class="field"><label for="f-q">Search</label><input id="f-q" type="search" placeholder="Name, topic…"></div>
  <div class="field"><label for="f-cat">Category</label><select id="f-cat"><option value="">All</option>${opts}</select></div>
  <div class="field"><label for="f-lvl">Level</label><select id="f-lvl"><option value="">All</option><option>beginner</option><option>intermediate</option><option>advanced</option></select></div>
  ${hasOss ? '<label class="check"><input id="f-oss" type="checkbox"> Open source only</label>' : ''}
  <label class="check"><input id="f-free" type="checkbox"> Free to use or read</label>
  <label class="check"><input id="f-fav" type="checkbox"> Favorites only</label>
  <button type="reset" class="btn ghost" id="f-reset">Reset</button>
</form>
<div class="countrow"><p id="count" class="muted" role="status" aria-live="polite">Showing ${items.length} of ${items.length}</p><p class="favtools" hidden><button type="button" class="btn ghost sm" id="fav-export">Export favorites</button> <label class="btn ghost sm" for="fav-import">Import favorites</label><input id="fav-import" type="file" accept="application/json" class="sr-only"> <span class="muted small">Favorites are saved in this browser only. Export them to move to another device.</span></p></div>
<div id="dir" data-total="${items.length}">${groups}</div>
<p id="empty" class="empty" hidden>Nothing matches these filters.</p>`;
  }

  // --- landing ---
  const counts = { tools: data.filter((r) => r.type !== 'learning').length, learning: data.filter((r) => r.type === 'learning').length, prompts: S.prompts.files.length, workflows: S.workflows.files.length, templates: tplFiles.filter((f) => f !== 'mcp-config.md').length, paths: S.paths.files.length, apps: S.apps.files.length, examples: exIdx.t.rows.length };
  const flagged = data.filter((r) => r.status !== 'active');
  const tiles = [
    ['tools/', 'tools', 'AI tools directory', `${counts.tools} verified, dated entries: coding agents, local models, MCP, frameworks, security.`],
    ['prompts/', 'prompts', 'Prompt library', `${counts.prompts} original prompts that demand evidence and validation.`],
    ['ai-applications/', 'apps', 'Building AI applications', `${counts.apps} guides for software that uses models: structured output, tools, prompt injection, evaluation.`],
    ['workflows/', 'workflows', 'Agentic workflows', `${counts.workflows} step-by-step processes with approval checkpoints and rollback.`],
    ['templates/', 'templates', 'Templates', `${counts.templates} copy-ready files: AGENTS.md, CLAUDE.md, MCP config, checklists.`],
    ['learning-paths/', 'paths', 'Learning paths', `${counts.paths} honestly paced paths with exercises and completion criteria.`],
    ['examples/', 'examples', 'Runnable examples', `${counts.examples} small examples with tests and a status line saying what was verified.`],
    ['resources/', 'resources', 'Learning resources', `${counts.learning} official docs and free, reputable references.`],
  ].map(([p, ic, t, d]) => `<a class="tile" href="__ROOT__${p}">${icon(ic)}<h3>${t}</h3><p>${d}</p><span class="more">Open <span aria-hidden="true">→</span></span></a>`).join('');
  const start = [
    ['tools/', 'tools', 'I want to find a tool', 'Compare coding agents, local models and MCP tools by licence and status.'],
    ['prompts/', 'prompts', 'I want a prompt to copy', 'Original prompts for debugging, review, security and architecture.'],
    ['ai-applications/', 'apps', 'I am building an AI feature', 'Structured outputs, tool calling, prompt injection and evaluation.'],
    ['learning-paths/', 'paths', 'I want to learn step by step', 'Paced paths from beginner to production, with exercises.'],
  ].map(([p, ic, t, d]) => `<li><a class="start" href="__ROOT__${p}">${icon(ic)}<span><strong>${t}</strong><span class="muted">${d}</span></span></a></li>`).join('');
  const stats = [[counts.tools, 'verified tools'], [counts.prompts, 'prompts'], [counts.workflows, 'workflows'], [counts.apps, 'AI app guides'], [counts.templates, 'templates'], [counts.learning, 'learning resources']].map(([n, l]) => `<li><strong>${n}</strong><span>${l}</span></li>`).join('');
  const hero = `<section class="hero">
  <p class="eyebrow">${esc(meta.projectTitle)}</p>
  <h1>From vibe coding to production-ready software.</h1>
  <p class="lead">Build with AI coding tools, then do the engineering that makes the result trustworthy: verified tool data, original prompts, agentic workflows with human approval points, templates and learning paths. Free, open source, no sign-up.</p>
  <button class="hero-search search-btn" type="button" aria-haspopup="dialog" aria-controls="palette"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><span class="sb-text">Search tools, prompts, workflows, guides…</span><kbd class="sb-kbd" aria-hidden="true">⌘K</kbd></button>
  <p class="cta"><a class="btn" href="__ROOT__tools/">Browse AI tools</a><a class="btn ghost" href="__ROOT__workflows/idea-to-mvp/">Start with Idea to MVP</a></p>
</section>
<ul class="stats" aria-label="What is inside">${stats}</ul>
<section aria-labelledby="where"><h2 id="where">Where do you want to start?</h2><ul class="starts">${start}</ul></section>
<section aria-labelledby="start"><h2 id="start">Everything in one place</h2><div class="grid tiles">${tiles}</div></section>
<section aria-labelledby="fresh"><h2 id="fresh">Why dates and caveats matter</h2>
<p>AI tooling changes weekly. These entries changed status or availability, and each carries the details and a verification date:</p>
<ul class="flagged">${flagged.map((r) => `<li><a href="__ROOT__tools/#r-${esc(r.id)}"><strong>${esc(r.name)}</strong></a> (${esc(r.status)}): ${esc(r.notes)}</li>`).join('')}</ul></section>
<section aria-labelledby="trust"><h2 id="trust">How we keep it honest</h2>
<ul><li>Every entry is checked against its official site or repository; unknowns are marked <em>Not verified</em>, never guessed. We never quote prices; we link the vendor's page.</li>
<li>One data file feeds the README, this website and the checks, so they cannot disagree. Automated tests run on every change.</li>
<li>Prompts, workflows and paths are labelled <strong>Untested</strong> until proven. Only examples whose tests pass are called verified.</li></ul>
<p><a class="btn ghost" href="${REPO}/issues/new/choose" rel="noopener">Suggest a resource or fix an error</a></p></section>`;
  page({ path: '', title: 'Shiporix', description: meta.description, body: hero, depth: 0, jsonld: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Shiporix', alternateName: meta.projectTitle, url: siteUrl, description: meta.description, creator: { '@type': 'Person', name: meta.founder }, license: 'https://creativecommons.org/licenses/by/4.0/' }) });

  // --- directories ---
  const dirIntro = (t, p, more = '') => `<p class="eyebrow">Directory</p><h1>${t}</h1><p class="lead">${p}</p>${more}`;
  page({ path: 'tools/', title: 'AI Coding Tools Directory', description: `Verified directory of ${counts.tools} AI coding agents, local models, MCP tools, agent frameworks and security tools, with licence, status and last-verified dates.`, depth: 1,
    body: dirIntro('AI tools directory', 'Coding agents, local models, MCP, agent frameworks, browser automation, testing and security tools. Each entry was checked against its official site or repository on the date shown. Anything we could not verify says so.', '<p class="note">Read the caveats on each card: tools change status quickly. "Free software" means an open-source licence; model or API usage can still cost money. We never quote prices.</p>') + directory({ types: ['tool', 'spec'], order: TOOL_ORDER, id: 'tools' }) });
  page({ path: 'resources/', title: 'Learning Resources for AI and Software Engineering', description: `${counts.learning} official docs and free, reputable resources for AI application engineering, security, Git, DevOps, accessibility and web performance.`, depth: 1,
    body: dirIntro('Learning resources', 'Official documentation and freely readable material. AI speeds up engineering; it does not replace engineering knowledge.') + directory({ types: ['learning'], order: LEARN_ORDER, id: 'resources' }) });
  data.filter((r) => r.type !== 'learning').forEach((r) => search.push({ t: r.name, s: r.summary, u: `tools/#r-${r.id}`, k: 'Tool' }));
  data.filter((r) => r.type === 'learning').forEach((r) => search.push({ t: r.name, s: r.summary, u: `resources/#r-${r.id}`, k: 'Resource' }));

  // --- markdown sections (index + detail pages) ---
  function mdSection(key, dir, label, indexTitle, indexDesc, cellsToDesc) {
    const sec = S[key]; const cards = [];
    const order = sec.files.map((f) => ({ slug: slugify(f.replace(/\.md$/, '')), title: firstH1(read(`${dir}/${f}`), f) }));
    for (const [i, f] of sec.files.entries()) {
      const src = `${dir}/${f}`; const md = read(src); const slug = slugify(f.replace(/\.md$/, ''));
      const row = sec.byFile.get(f); const title = firstH1(md, slug);
      const desc = row ? cellsToDesc(row) : title;
      const status = (md.match(/Status: \*\*([A-Za-z]+)\*\*/) || [])[1];
      cards.push(`<a class="tile" href="__ROOT__${dir}/${slug}/">${icon(ICON_KEY[dir])}<h2>${esc(title)}</h2><p>${esc(desc)}</p>${status ? `<span class="badge ${status === 'Verified' ? 'ok' : ''}">${status}</span>` : ''}</a>`);
      const html = makeMarkdown(src, links).parse(stripFirstH1(md));
      const heads = [...html.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)].map((m) => [m[1], m[2].replace(/<[^>]+>/g, '')]);
      const toc = heads.length >= 3 ? `<nav class="toc" aria-label="On this page"><p class="toc-h">On this page</p><ol>${heads.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol></nav>` : '';
      const mins = Math.max(1, Math.round(md.split(/\s+/).length / 200));
      const prev = order[i - 1], next = order[i + 1];
      const pager = prev || next ? `<nav class="pager" aria-label="More in ${esc(label)}">${prev ? `<a class="pg prev" href="__ROOT__${dir}/${prev.slug}/"><span class="muted small">Previous</span><strong>${esc(prev.title)}</strong></a>` : '<span></span>'}${next ? `<a class="pg next" href="__ROOT__${dir}/${next.slug}/"><span class="muted small">Next</span><strong>${esc(next.title)}</strong></a>` : '<span></span>'}</nav>` : '';
      const body = `<nav class="crumbs" aria-label="Breadcrumb"><a href="__ROOT__${dir}/">${label}</a> <span aria-hidden="true">/</span> <span>${esc(title)}</span></nav>
<div class="doc-layout"><div><article class="doc"><h1>${esc(title)}</h1><p class="meta">${status ? `<span class="badge ${status === 'Verified' ? 'ok' : ''}">${status}</span> ` : ''}<span class="muted">${mins} min read</span> <span class="muted" aria-hidden="true">·</span> <a href="${REPO}/blob/main/${src}" rel="noopener">Edit on GitHub</a></p>${html}</article>${pager}</div>${toc}</div>`;
      page({ path: `${dir}/${slug}/`, title, description: (md.match(/## (?:Objective|Purpose|Why it matters)\n+([^\n]+)/) || [, desc])[1].slice(0, 200), body, depth: 2 });
      search.push({ t: title, s: desc, u: `${dir}/${slug}/`, k: label });
    }
    const intro = makeMarkdown(`${dir}/README.md`, links).parse(stripFirstH1(sec.t.intro)); const outro = makeMarkdown(`${dir}/README.md`, links).parse(sec.t.outro);
    page({ path: `${dir}/`, title: indexTitle, description: indexDesc, depth: 1, body: `<p class="eyebrow">${label}</p><h1>${indexTitle}</h1><div class="doc">${intro}</div><div class="grid tiles">${cards.join('')}</div><div class="doc">${outro}</div>` });
  }
  mdSection('prompts', 'prompts', 'Prompts', 'Developer Prompt Library', `${counts.prompts} original prompts for requirements, architecture, debugging, code review, security and more. Each with inputs, constraints, validation and safety.`, (r) => `${plain(r[1])}: ${plain(r[2])}`);
  mdSection('workflows', 'workflows', 'Workflows', 'Agentic Development Workflows', `${counts.workflows} step-by-step AI-assisted engineering workflows with human approval checkpoints, failure modes and rollback.`, (r) => plain(r[1]));
  mdSection('apps', 'ai-applications', 'AI apps', 'Building AI Applications: Guides', `${counts.apps} guides for building software that uses language models: structured outputs, tool calling and agents, prompt injection and data safety, and evaluation.`, (r) => plain(r[1]));
  mdSection('paths', 'learning-paths', 'Learning paths', 'Learning Paths', `${counts.paths} practical learning paths from beginner to production engineering with AI, with exercises and completion criteria.`, (r) => `${plain(r[1])}. ${plain(r[2])}`);

  // --- templates ---
  const tcards = [];
  mkdirSync(join(out, 'downloads'), { recursive: true });
  for (const f of tplFiles) {
    const src = `templates/${f}`; const raw = read(src); const slug = slugify(f); const title = tplTitle(f); const desc = tplDesc.get(f) || title;
    cpSync(join(ROOT, src), join(out, 'downloads', f));
    const isDoc = DOC_TEMPLATES.has(f);
    const lang = f.endsWith('.json') ? 'json' : f.endsWith('.md') ? 'markdown' : 'text';
    const crumbs = `<nav class="crumbs" aria-label="Breadcrumb"><a href="__ROOT__templates/">Templates</a> <span aria-hidden="true">/</span> <span>${esc(title)}</span></nav>`;
    const body = isDoc
      ? `${crumbs}<article class="doc"><h1>${esc(title)}</h1>${makeMarkdown(src, links).parse(stripFirstH1(raw))}</article><p><a class="btn ghost" href="__ROOT__downloads/${esc(f)}" download>Download ${esc(f)}</a></p>`
      : `${crumbs}<h1>${esc(title)}</h1><p class="lead">${esc(desc)}</p><p class="note">Replace every <code>{{PLACEHOLDER}}</code> and fake value. Never commit real credentials.</p><p class="cta"><a class="btn ghost" href="__ROOT__downloads/${esc(f)}" download>Download ${esc(f)}</a></p><pre class="raw" data-lang="${lang}"><code>${esc(raw)}</code></pre>`;
    page({ path: `templates/${slug}/`, title: isDoc ? title : `${title} Template`, description: (isDoc ? desc : `${desc}. Copy-ready template from the Shiporix toolkit, MIT licensed.`).slice(0, 200), body, depth: 2 });
    if (!isDoc) tcards.push(`<a class="tile" href="__ROOT__templates/${slug}/">${icon('templates')}<h2>${esc(title)}</h2><p>${esc(desc)}</p><span class="muted">${esc(f)}</span></a>`);
    search.push({ t: title, s: desc, u: `templates/${slug}/`, k: 'Template' });
  }
  const mcpGuide = `<p>See also the <a href="__ROOT__templates/mcp-config-md/">MCP configuration guide</a>.</p>`;
  page({ path: 'templates/', title: 'AI Coding Templates: AGENTS.md, CLAUDE.md, MCP and Checklists', description: `Copy-ready templates: AGENTS.md, CLAUDE.md, MCP configuration, env example, PRD, ADR, pull request and production-readiness checklists.`, depth: 1,
    body: `<p class="eyebrow">Library</p><h1>Templates</h1><div class="doc">${makeMarkdown('templates/README.md', links).parse(stripFirstH1(tplIdx.intro))}</div><div class="grid tiles">${tcards.join('')}</div>${mcpGuide}<div class="doc">${makeMarkdown('templates/README.md', links).parse(tplIdx.outro)}</div>` });

  // --- examples (index only; code and READMEs live on GitHub) ---
  const ex = exIdx.t.rows.map((r) => { const l = mdLink(r[0]); return `<a class="tile" href="${REPO}/tree/main/examples/${esc(posix.dirname(l.href))}" rel="noopener">${icon('examples')}<h2>${esc(l.text)}</h2><p>${esc(plain(r[1]))}</p><span class="badge">${esc(plain(r[3]))}</span></a>`; }).join('');
  page({ path: 'examples/', title: 'Runnable AI Engineering Examples', description: 'Small, independently runnable AI engineering examples with tests, environment examples and an explicit status of what was verified.', depth: 1,
    body: `<p class="eyebrow">Runnable</p><h1>Examples</h1><div class="doc">${makeMarkdown('examples/README.md', links).parse(stripFirstH1(exIdx.t.intro))}</div><div class="grid tiles">${ex}</div><div class="doc">${makeMarkdown('examples/README.md', links).parse(exIdx.t.outro)}</div>` });

  // --- 404, assets, robots, sitemap, search index ---
  page({ path: '404.html', title: 'Page not found', description: 'This page does not exist on the Shiporix site. Use the navigation to find the tools, prompts, workflows or templates.', depth: 0, noindex: true, body: `<h1>Page not found</h1><p class="lead">That page does not exist. Try the <a href="./">home page</a> or the <a href="tools/">tools directory</a>.</p>` });
  cpSync(join(ROOT, 'site/assets'), join(out, 'assets'), { recursive: true });
  cpSync(join(ROOT, 'assets/social-preview.png'), join(out, 'assets/social-preview.png'));
  writeFileSync(join(out, '.nojekyll'), '');
  writeFileSync(join(out, 'assets/search-index.json'), JSON.stringify(search));
  writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`);
  writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${esc(siteUrl + p.path)}</loc></url>`).join('\n')}\n</urlset>\n`);
  return { out, pages: pages.length, search: search.length };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2); const get = (k) => (a.includes(k) ? a[a.indexOf(k) + 1] : undefined);
  const r = buildSite({ out: get('--out') ? join(process.cwd(), get('--out')) : undefined, siteUrl: get('--url') || process.env.SITE_URL || DEFAULT_URL });
  console.log(`built ${r.pages} pages, ${r.search} search entries -> ${r.out}`);
}
