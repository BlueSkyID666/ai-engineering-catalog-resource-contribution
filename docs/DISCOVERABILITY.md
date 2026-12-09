# Brand and discoverability strategy

Goal: a distinctive long-term brand **and** organic findability. No keyword stuffing, no artificial engagement, no claims about rankings. Facts below were checked on 2026-12-09.

## Naming

| Element | Value | Why |
|---|---|---|
| Brand | **Shiporix** | Distinctive, short, pronounceable, ties to "Ship" in the brand line |
| Full title | Shiporix — Open-Source AI Engineering Toolkit | Brand + plain description of what it is |
| Repository (proposed) | `shiporix-ai-engineering-toolkit` | GitHub search matches names; the brand alone has no search intent yet |
| Package name | `shiporix-ai-engineering-toolkit` (private) | Consistent |
| Founder attribution | MD. Arman Hossain | One consistent form everywhere |

**Availability (2026-12-09):** `rajucs/shiporix*` free; no GitHub repo or user named `shiporix`; npm and PyPI return 404; no DNS records for shiporix.com/.dev/.ai/.org/.io/.app; a web search found no software or brand called Shiporix. Caveats: DNS silence does not prove a domain is unregistered; the web search is not a trademark search; many "Ship___" marks exist in the shipping/logistics industry. Check your registrar and the relevant trademark database before investing in the brand. **The GitHub rename has not been performed and needs owner approval.** GitHub redirects the old URL after a rename and keeps stars, forks and history.

## Repository metadata (not yet applied)

Source: [`data/repo-metadata.json`](../data/repo-metadata.json), validated by `npm test`.

- **Description:** *Shiporix: an open-source AI engineering toolkit with verified AI coding tool data, reusable prompts, agentic workflows, AGENTS.md and CLAUDE.md templates, MCP config examples, and production-readiness checklists.* It names only what exists today.
- **Topics (16 of GitHub's maximum 20):** lowercase letters, numbers and hyphens, 50 characters or fewer, per GitHub docs (checked 2026-12-09). Topics for content that does not exist yet (`rag`, `llm`, `context-engineering`, `learning-roadmap`, `ai-agents`) are held back until the content ships, so we never use misleading keywords.
- **Social preview:** GitHub recommends 1280×640 px, PNG/JPG/GIF under 1 MB. [`assets/social-preview.png`](../assets/social-preview.png) is 1280×640 and about 240 KB. The owner uploads it under Settings → Social preview (not possible via API).

## Search intent map: honest status

Every target topic needs a *useful* page that genuinely answers it. Pages that do not exist are not claimed.

| Target topic | Page that serves it today | Status |
|---|---|---|
| AI engineering toolkit | [README](../README.md) | exists |
| AI coding tools | [tools/](../tools/README.md) (verified, dated, with status caveats) | exists |
| AGENTS.md and CLAUDE.md templates | [templates/AGENTS.md](../templates/AGENTS.md), [templates/CLAUDE.md](../templates/CLAUDE.md) | exists, format checked against official docs |
| MCP developer tools | [tools/ MCP section](../tools/README.md#mcp-model-context-protocol), [MCP config guide](../templates/mcp-config.md) | exists |
| AI-assisted software development / agentic engineering | [workflows/](../workflows/README.md), [prompts/](../prompts/README.md) | exists (tool-agnostic, labelled Untested) |
| Vibe coding to production | [Idea to MVP](../workflows/idea-to-mvp.md), [readiness checklist](../templates/production-readiness-checklist.md) | exists; flagship article planned |
| Claude Code prompts / OpenAI Codex workflows | Prompts and workflows are **tool-agnostic today**. Tool-specific pages must be written after re-verifying each tool's current official docs | planned |
| Context engineering | none | planned (Phase 2) |
| AI engineering roadmaps | [learning-paths/](../learning-paths/README.md) (3 of 7) | partly exists |
| RAG and AI application development | none | planned (Phase 2 `ai-applications/`) |

## Sustainable practices

1. **One data source** ([`data/resources.json`](../data/resources.json)) feeds README, directory pages and the future site, so there is no duplicate content to drift apart.
2. **Each page has one purpose and a unique H1/title** that states what it is in plain words. The brand appears once, naturally.
3. **Freshness is visible:** `lastVerified` dates and status caveats are the content competitors lack. Keep them honest; weekly maintenance updates them.
4. **Original, tested content beats volume.** Do not publish low-quality AI-generated articles. Publish a piece only if you ran it and can show the evidence.
5. **Website (Phase 3):** one canonical URL per page, descriptive `<title>` and meta description, Open Graph and Twitter tags, `sitemap.xml`, `robots.txt`, structured data (`SoftwareSourceCode`/`Article` JSON-LD only where accurate), semantic HTML and headings, per-resource pages generated from JSON, accessible by default. Fast and tracker-free.
6. **AI-search friendliness** comes from the same things: clear, factual, well-structured pages with explicit dates and sources, plus a plain-text `llms.txt` only if it proves useful. No ranking guarantees are made.
7. **Founder attribution** is one consistent line (MD. Arman Hossain, GitHub `@rajucs`) in the README, website about/footer, package metadata and release notes. Public profiles (LinkedIn, GitHub profile) must be updated by the owner; this repository cannot edit them.
8. **Never:** star or follow exchanges, bots, fake testimonials or counts, hidden text, doorway pages, or promising a number of stars.
