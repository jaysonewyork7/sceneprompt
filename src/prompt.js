const TEMPLATES = ["Product demo", "Before / after", "Talking character", "Image poster", "Story scene", "Tutorial", "Founder story", "Comparison", "Launch announcement", "Customer FAQ"];
const STYLES = ["Cinematic", "Clean tech", "Cartoon 3D", "Realistic UGC", "Documentary", "Minimal editorial", "Product photography", "Hand-drawn"];
const AUDIENCES = ["small business owners", "creators", "developers", "students", "general viewers"];

function clean(value, fallback, max = 240) {
  const normalized = String(value ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  return (normalized || fallback).slice(0, max);
}

export function buildPromptData({ topic, template, style, audience } = {}, { now = new Date() } = {}) {
  const subject = clean(topic, "your topic");
  const format = TEMPLATES.includes(template) ? template : TEMPLATES[0];
  const visualStyle = STYLES.includes(style) ? style : STYLES[0];
  const target = clean(audience, "viewers", 160);
  const sections = {
    hook: `HOOK (0–3s): Introduce ${subject} with one clear, truthful result. Earn attention without exaggeration.`,
    videoPrompt: `${visualStyle} vertical 9:16 ${format.toLowerCase()} about ${subject}, made for ${target}. Show the real result first, then three clear steps, close-up details, natural motion and readable captions. Use plausible lighting, coherent geography and continuity. No watermark, fabricated logo, unsupported claim or misleading before/after.`,
    imagePrompt: `${visualStyle} image about ${subject} for ${target}; one clear hero subject, authentic materials and lighting, strong visual hierarchy, readable headline, mobile-first composition and natural background detail. Avoid synthetic-looking stock scenes and fabricated branding.`,
    script: [
      "1. State the audience's real problem.",
      "2. Show the actual product, process or result.",
      "3. Explain three useful steps.",
      "4. State a relevant limitation or trade-off.",
      "5. Invite a genuine question or next step."
    ],
    caption: `${subject} — a practical look at the process. What would you improve?`,
    publishingChecklist: [
      "Verify every factual and product claim against evidence.",
      "Obtain rights for music, footage, likenesses and brand assets.",
      "Disclose AI-generated or altered content where required.",
      "Follow the destination platform's current rules.",
      "Do not promise views, sales or income."
    ]
  };
  return {
    schemaVersion: "1.0.0",
    product: "ScenePrompt",
    metadata: {
      license: "Apache-2.0",
      noGuarantee: true,
      generatedAt: now.toISOString(),
      privacy: "Generated locally in the browser; no backend upload."
    },
    input: { topic: subject, template: format, style: visualStyle, audience: target },
    sections
  };
}

export function buildPromptPack(input = {}) {
  const { sections } = buildPromptData(input);
  return [
    sections.hook, "", "VIDEO PROMPT:", sections.videoPrompt, "",
    "IMAGE PROMPT:", sections.imagePrompt, "", "SHORT SCRIPT:",
    ...sections.script, "", "CAPTION:", sections.caption, "",
    "PUBLISHING CHECKLIST:", ...sections.publishingChecklist.map(item => `- ${item}`)
  ].join("\n");
}

export const promptOptions = Object.freeze({ templates: TEMPLATES, styles: STYLES, audiences: AUDIENCES });
