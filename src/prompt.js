const TEMPLATES = ["Product demo", "Before / after", "Talking character", "Image poster", "Story scene"];
const STYLES = ["Cinematic", "Clean tech", "Cartoon 3D", "Realistic UGC"];

function clean(value, fallback, max = 240) {
  const normalized = String(value ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  return (normalized || fallback).slice(0, max);
}

export function buildPromptPack({ topic, template, style, audience } = {}) {
  const subject = clean(topic, "your topic");
  const format = TEMPLATES.includes(template) ? template : TEMPLATES[0];
  const visualStyle = STYLES.includes(style) ? style : STYLES[0];
  const target = clean(audience, "viewers", 160);
  return [
    `HOOK (0–3s): Stop scrolling — introduce ${subject} with one clear, truthful result.`,
    "",
    "VIDEO PROMPT:",
    `${visualStyle} vertical 9:16 short video, ${format.toLowerCase()} about ${subject}, made for ${target}. Show the real result first, then three clear steps, close-up details, natural motion and readable captions. No watermark, fabricated logo, unsupported claim or misleading before/after.`,
    "",
    "IMAGE PROMPT:",
    `${visualStyle} poster about ${subject} for ${target}; one clear hero subject, strong visual hierarchy, readable headline, mobile-first composition and space for text.`,
    "",
    "SHORT SCRIPT:",
    "1. State the audience's problem.",
    "2. Show the real result.",
    "3. Explain three useful steps.",
    "4. State an honest limitation where relevant.",
    "5. Invite viewers to try, save or ask a genuine question.",
    "",
    "CAPTION:",
    `${subject} — a practical look at the process. What would you improve?`,
    "",
    "PUBLISHING CHECKLIST:",
    "- Verify every factual and product claim.",
    "- Obtain rights for music, footage, likenesses and brand assets.",
    "- Disclose AI-generated or altered content where required.",
    "- Follow the destination platform's current rules.",
    "- Do not promise views, sales or income."
  ].join("\n");
}

export const promptOptions = Object.freeze({ templates: TEMPLATES, styles: STYLES });
