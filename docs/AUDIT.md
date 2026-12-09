# Repository audit (Phase 0)

Date: 2026-12-09. All numbers come from the GitHub API at that time; nothing is estimated.

## Repository state

| Item | Finding |
|---|---|
| Repo | `rajucs/Book-For-Programmers`, public, default branch `main`, not archived |
| Permissions (authenticated `gh`) | admin, maintain, push, triage, pull |
| Stars / forks | 755 / 204 |
| Contributors | 1 listed by the API (`rajucs`, 3 commits). Earlier PRs from others were merged (#1, #2, #4) |
| Issues / PRs | 1 open issue (#5 "Where are the books?", 2023); PRs #1, #2, #4 merged |
| Branches / releases | `main` only / none |
| Files at audit | `README.md` only (417 bytes): says the books were deleted for copyright reasons |
| Licence | **None.** (An earlier merged PR #4 titled "Added 1 book and a License" is not reflected in the current tree.) |
| Workflows / Pages | none / not enabled |
| Description / topics | empty / none |
| History | 3 commits: initial (2023-08-27), README (2023-10-05), "Delete dsfa" (2026-12-08) |

## Conclusions

1. **Nothing legitimate remains to preserve** in the file tree: the book collection was removed for copyright reasons and must not return. What is preserved is the repository identity: history, stars, forks and the issue/PR record.
2. **Issue #5** ("Where are the books?") should get a short, honest answer when the repository is relaunched. Draft is in STATUS.
3. **No licence** means all rights are reserved by default. A licence must be chosen by the owner before inviting contributions.
4. **Stars were earned by a book collection.** The project history section states this plainly rather than hiding it. We make no claim that the stars reflect the new project.

## Name check

- `rajucs/awesome-ai-engineering`: available (404 on 2026-12-09), but see the collision below. **Superseded:** the owner chose the brand Shiporix; see [DISCOVERABILITY.md](DISCOVERABILITY.md).
- ⚠ **Name collision in search:** `dipakkr/awesome-ai-engineering` (about 22.7k stars, MIT, active) uses the same name, and `boxabirds/`, `dave-nachman/` variants exist. GitHub allows it, but search results and conversation will confuse the two. Options: keep the name and differentiate in the description; or choose a more distinctive name (for example one that carries "production" or "ship"). **Owner decision.** See STATUS.

## Competitive scan (light; stars at 2026-12-09)

| Repo | Stars | Observation |
|---|---|---|
| `hesreallyhim/awesome-claude-code` | ~59.7k | Strong single-tool focus; resource list |
| `punkpeye/awesome-mcp-servers` | ~99k | Large MCP server index |
| `Shubhamsaboo/awesome-llm-apps` | ~147k | Large collection of runnable LLM app examples |
| `dipakkr/awesome-ai-engineering` | ~22.7k | Resources, roadmaps and projects for AI engineering; same name as the proposal |
| `filipecalegario/awesome-vibe-coding` | ~5.5k | Vibe-coding references |

Gaps we can credibly fill (hypotheses to validate, not guarantees): (a) *vibe-coding to production* process: workflows with approval gates, rollback and verification; (b) data that is machine-checked and dated (most lists have no `last verified` or status notes); (c) honest labelling of tested vs untested content; (d) ready-to-copy agent instruction and review templates. We do not copy any competitor's content.

## Open items

- Deeper competitive review (organization patterns, contribution flow) is still to do.
- Official-docs research was done for the tools in the directory; broader AI-application topics (RAG, evals, etc.) are Phase 2.
- Verify GitHub topic limits before applying (see STATUS: not yet applied).
