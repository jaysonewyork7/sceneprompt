# Security Policy

ScenePrompt is a static, client-side browser application with no backend, no user accounts, no API keys, and no server-side data storage.

## Supported versions
Only the latest commit on `main` is supported.

## Reporting a vulnerability
Do not open a public issue for a security vulnerability (for example, XSS/injection in prompt handling or a service-worker caching flaw).

Report privately via email: **jaysonewyork@muse.ai** with subject `[SECURITY] ScenePrompt — <short description>`, including reproduction steps and commit SHA.

## Scope
- `index.html`, `app.js`, `src/prompt.js`, `sw.js`, `schema/sceneprompt-pack.schema.json`
- `.github/workflows/`
- Any unexpected remote script loading, HTML injection, or data exfiltration.
