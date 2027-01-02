# Contributing to ScenePrompt

Thank you for helping keep ScenePrompt clean, private, and useful for humans and AI agents.

## Project boundaries
- Keep the default app static, client-side, and dependency-free.
- Do not add API keys, backends, analytics, remote scripts/fonts, or network uploads without explicit maintainer approval.
- Never add fabricated testimonials, engagement guarantees, or income claims.
- Preserve Apache License 2.0 notices.

## Local verification
Prerequisite: Node.js 20+.

```sh
npm test
# or
node --test
```

## Pull request checklist
- Describe what changed and why.
- Include exact `npm test` output.
- Update `schema/sceneprompt-pack.schema.json` and tests if `buildPromptData()` changes.
- Update `README.md` if user-facing behavior or setup changes.
- Keep commits free of credentials, personal data, and large binary assets.
