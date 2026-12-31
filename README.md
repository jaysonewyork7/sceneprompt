# ScenePrompt

**A free, browser-based AI short-video and image prompt pack generator.** Create a hook, video prompt, image prompt, short script, caption and publishing checklist from one idea.

- No account or API key required.
- Runs locally in your browser; no server or build step.
- No user content is sent to a backend by this static app.
- Exports a plain-text prompt pack for your preferred image/video generation tool.

## Try it

Clone the repository and open `index.html` in a modern browser.

```bash
git clone https://github.com/jaysonewyork7/sceneprompt.git
cd sceneprompt
# Open index.html in Chrome, Firefox, Safari or Edge.
```

No npm install, API key, account or paid service is needed.

## Use it

1. Enter a topic, product or idea.
2. Choose a format, visual style and audience.
3. Generate the prompt pack.
4. Edit the output to fit your actual product and evidence.
5. Copy it or export `sceneprompt.txt`.

## What it generates

- A short opening hook.
- A vertical 9:16 video-generation prompt.
- A matching image/poster prompt.
- A concise five-part script.
- A caption and responsible-publishing checklist.

The generator is a prompt-writing helper, not a video renderer, image generator, marketing service or revenue system. Output quality depends on the brief and the external tools you choose. It does not guarantee views, sales or income.

## Privacy and safety

The static generator processes entered text in your browser. It does not need an account, analytics SDK, AI API or backend. If you paste generated prompts into another service, that service's privacy terms apply. Do not include passwords, private customer data or confidential information.

Always verify product claims, permissions, likeness rights, music rights and platform disclosure requirements before publishing.

## For AI coding agents

Read [AGENTS.md](AGENTS.md) before changing this project. Preserve the no-backend/no-key default, keep generated claims honest, add tests for behaviour changes and never add analytics or network transmission without explicit maintainer approval.

## Development and tests

Prerequisite: Node.js 20 or newer.

```bash
node --test
```

The project is intentionally dependency-free. Tests cover prompt generation, defaults, template/style/audience handling and output safety.

## Contributing

Small, focused pull requests are welcome. Include what changed, how to reproduce it, test output from `node --test`, and screenshots for visible UI changes. Do not commit credentials, personal data, generated customer assets or large binary files.

## License

No license file is currently present. Until the repository owner adds a license, do not assume permission to reuse, redistribute or commercially exploit this code.
