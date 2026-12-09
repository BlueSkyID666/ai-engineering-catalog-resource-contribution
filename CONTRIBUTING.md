# Contributing

Thank you for helping. The easiest contributions are a **correction** (dead link, wrong licence, outdated status) or a **new resource**. You do not need to be an expert.

## Quickest ways to contribute

1. **Report a problem or suggest a resource:** open an [issue](../../issues/new/choose) using the *Resource submission* or *Correction* form. A maintainer will add it.
2. **Add it yourself:** edit [`data/resources.json`](data/resources.json) (one JSON object per resource), run the checks, open a pull request.

## Adding a resource

Copy an existing entry and change it. Required fields are defined in [`data/resources.schema.json`](data/resources.schema.json).

```bash
npm install
# edit data/resources.json
npm run build      # regenerates tools/README.md and resources/README.md
npm run check      # schema, duplicates, quality rules, tests
npm run links      # optional: verifies URLs over the network
```

Commit the JSON **and** the regenerated pages. CI fails if they are out of sync. Never edit `tools/README.md` or `resources/README.md` by hand.

## Inclusion criteria

A resource is accepted when it is:

- **Relevant:** helps people learn, build, test, secure or ship software with AI-assisted workflows, or build AI-powered apps, or core engineering fundamentals.
- **Useful and maintained:** official docs, an actively maintained project, or a well-regarded free learning resource. If archived or restricted, say so (`status` + `notes`).
- **Legally accessible:** freely and legitimately available. **No pirated books, PDFs, leaked prompts or proprietary code.** Link to the publisher's own free version or the official purchase page, never a copy.
- **Accurate:** every field is backed by the official site or repository. If you cannot verify a licence, set `openSource: null`. **Do not state prices**; link the vendor's pricing page in `costUrl`.
- **Not a duplicate** (validation catches same id, name, URL or repo).
- **Not self-promotion without value.** Your own project is welcome if it meets the criteria above and you disclose that it is yours.

## Prompts, workflows, templates

- Prompts live in [`prompts/`](prompts/) and must contain the seven sections: Objective, Required inputs, Constraints, Prompt, Deliverables, Validation, Safety. Use `{{PLACEHOLDERS}}`.
- Workflows live in [`workflows/`](workflows/) and need: Purpose, Prerequisites, Steps, Approval checkpoints, Artifacts, Testing and validation, Failure modes, Recovery and rollback, plus examples where relevant.
- Templates live in [`templates/`](templates/). Never include real credentials, tokens or private infrastructure details; use obvious fake values.
- Mark anything you have not run yourself as **Untested**. Only code with passing tests may be labelled *verified*.

`npm test` enforces the required sections.

## Attribution and licensing

Write original content. If you adapt something, cite the source and its licence in the file. Do not paste text from other repositories or books. By contributing you agree your work is licensed under the licence that applies to the files you change: see [LICENSING.md](LICENSING.md).

## Pull request checklist

- [ ] `npm run check` passes
- [ ] Sources checked against official pages (not memory)
- [ ] No secrets, private data, or copyrighted material
- [ ] CHANGELOG entry for notable changes

## Maintainer review checklist

Relevance · usefulness · legal accessibility · accuracy (open each link) · duplication · status/notes honest · `lastVerified` set to the real check date · CI green.

Be kind: see the [Code of Conduct](CODE_OF_CONDUCT.md). For security issues, see [SECURITY.md](SECURITY.md).
