# Instructions for AI coding agents

## Mission
Improve ScenePrompt as a dependable, free, browser-based prompt-pack generator.

## Non-negotiable constraints
- Keep the default app client-side, static and dependency-free.
- Do not introduce an API key, backend, analytics, telemetry, tracking pixel or network upload without explicit maintainer approval.
- Never add fabricated testimonials, performance claims, guaranteed views, guaranteed sales or guaranteed income.
- Do not silently change the licence or claim the project is open source while no licence file exists.
- Preserve accessibility: labels, keyboard operation, visible focus and useful status feedback.
- Treat user-entered text as untrusted content; do not inject it as HTML.
- Do not use remote scripts or fonts by default.

## Workflow
1. Inspect existing behaviour before editing.
2. Keep changes small and explain their impact.
3. Add or update Node built-in tests for logic changes.
4. Run `node --test`.
5. Check the app manually in a modern mobile and desktop browser when possible.
6. Update README when user-facing behaviour or setup changes.
7. Report what was built, tested, failed and remains blocked. Never claim browser/device testing that did not occur.

## Product boundary
ScenePrompt writes prompts and scripts. It does not generate media, publish posts, scrape platforms or provide marketing guarantees.
