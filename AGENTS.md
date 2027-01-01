# Instructions for AI coding agents

## Mission
Improve ScenePrompt as a dependable, free, browser-based prompt-pack generator and structured prompt export tool.

## Non-negotiable constraints
- Keep the default app client-side, static and dependency-free.
- Do not introduce an API key, backend, analytics, telemetry, tracking pixel or network upload without explicit maintainer approval.
- Never add fabricated testimonials, performance claims, guaranteed views, guaranteed sales or guaranteed income.
- The project is licensed under Apache-2.0; preserve the LICENSE and required notices.
- Preserve accessibility: labels, keyboard operation, visible focus and useful status feedback.
- Treat user-entered text as untrusted content; do not inject it as HTML.
- Do not use remote scripts or fonts by default.
- JSON exports must retain schemaVersion, license, noGuarantee and generatedAt metadata.

## Workflow
1. Inspect existing behaviour and repository history before editing.
2. Keep changes focused but complete; prefer permanent fixes over workarounds.
3. Add or update Node built-in tests for logic changes.
4. Run `npm test` (or `node --test`) and report the exact result.
5. Check the app manually in a modern mobile and desktop browser when possible.
6. Update README when user-facing behaviour or setup changes.
7. Report what was built, tested, failed and remains blocked. Never claim browser/device testing that did not occur.

## Product boundary
ScenePrompt writes prompts, scripts and structured prompt data. It does not generate media, publish posts, scrape platforms, provide legal advice or make marketing guarantees. External publishing, account access and paid services remain outside this application.
