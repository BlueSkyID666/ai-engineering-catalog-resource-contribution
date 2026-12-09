# Roadmap

Status key: ✅ done · 🟡 partial · ⬜ not started. Detail and validation results live in [docs/STATUS.md](docs/STATUS.md). Quality over breadth: a phase is done only when its content is usable and validated.

## Phase 0: Audit and planning ✅
- ✅ Inspect repository, licence, permissions, branches, issues, history ([docs/AUDIT.md](docs/AUDIT.md))
- ✅ Name and brand availability check (Shiporix; see [docs/DISCOVERABILITY.md](docs/DISCOVERABILITY.md))
- ✅ Verify official tool status and links
- ✅ Permanent project instructions ([AGENTS.md](AGENTS.md))
- 🟡 Competitive research: only lightly done; see AUDIT "Open items"

## Phase 1: Foundation 🟡
- ✅ Data layer, schema, validators, generator, tests
- ✅ AI tools directory and learning resources (45 entries)
- ✅ README, banner, contribution docs, code of conduct, security policy
- ✅ Issue forms, PR template, CI workflow
- 🟡 Prompt library: 10 of ~24 planned prompts
- 🟡 Workflows: 5 of 15 planned
- 🟡 Templates: 9 of 17 planned
- ⬜ Cursor rules template (format must be re-verified; cursor.com/docs currently redirects off-site)
- ⬜ Historical resource preservation: nothing legitimate remains in the repo; see AUDIT

## Phase 2: Engineering content ⬜
- 🟡 `learning-paths/`: 3 of 7 roadmaps (the rest need the `ai-applications/` guides)
- ⬜ `ai-applications/` (LLM fundamentals → RAG, tool calling, evals, prompt-injection, privacy, cost, observability)
- ⬜ `engineering/` fundamentals (security, testing, architecture, multi-tenant SaaS)
- 🟡 `examples/`: 1 of ~10 (structured-output-guard, core verified in CI)
- ⬜ Remaining prompts, workflows, templates

## Phase 3: Website ⬜
- ⬜ Static searchable site on GitHub Pages reading `data/*.json` (filters, copy-prompt, favourites in localStorage, dark/light, SEO/OG, sitemap)
- ⬜ Accessibility checks (axe / Lighthouse in CI)

## Phase 4: Community and maintenance ⬜
- ⬜ Scheduled link health report (opens an issue; never auto-removes entries)
- ⬜ Dependency review, secret scanning
- ⬜ Weekly maintenance review, regular releases, freshness reviews
- ⬜ Organic growth plan (see [docs/launch-plan.md](docs/launch-plan.md), draft)

## Needs owner approval before happening
Repo rename · licence choice · merge to `main` · first release · enabling GitHub Pages/Discussions · applying description and topics.
