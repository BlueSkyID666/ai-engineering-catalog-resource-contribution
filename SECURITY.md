# Security Policy

## Scope

This repository contains documentation, data, templates and (later) small example apps and a static website. Security-relevant issues include: leaked credentials, unsafe advice in prompts/templates (for example, instructions that would disable safeguards), vulnerable example code or dependencies, and malicious or compromised resource links.

## Reporting

Please **do not open a public issue** for a vulnerability or exposed secret. Use GitHub's private reporting: **Security → Report a vulnerability** on this repository (the owner must have private vulnerability reporting enabled; see [docs/STATUS.md](docs/STATUS.md)). If that option is unavailable, contact the maintainer through the contact option on the GitHub profile of `@rajucs`.

Include what you found, where, and how to reproduce it. We aim to acknowledge reports within a few days. This is a volunteer project, so we cannot promise fixed timelines or bounties.

## Handling secrets

- Never commit real keys. Use `.env.example` with placeholders. `.env` is git-ignored.
- If you find a real credential in this repository, report it privately; the owner must revoke it at the provider, since removing it from git history does not make it safe again.

## Dependencies

Dev dependencies are minimal (`ajv`, `ajv-formats`). Dependency review and secret scanning are planned for CI (see ROADMAP).
