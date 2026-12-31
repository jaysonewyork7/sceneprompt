import test from "node:test";
import assert from "node:assert/strict";
import { buildPromptPack, promptOptions } from "../src/prompt.js";

test("generates all prompt-pack sections", () => {
  const result = buildPromptPack({ topic: "ceramic coffee mug", template: "Product demo", style: "Cinematic", audience: "home baristas" });
  for (const section of ["HOOK", "VIDEO PROMPT", "IMAGE PROMPT", "SHORT SCRIPT", "CAPTION", "PUBLISHING CHECKLIST"]) assert.ok(result.includes(section), section);
  assert.match(result, /ceramic coffee mug/); assert.match(result, /home baristas/);
});
test("uses safe defaults for missing or invalid options", () => {
  const result = buildPromptPack({ template: "invalid", style: "unknown" });
  assert.match(result, /Cinematic vertical 9:16/); assert.match(result, /product demo/);
});
test("normalizes control characters and bounds input", () => {
  const result = buildPromptPack({ topic: "safe\nidea\u0000" });
  assert.match(result, /safe idea/); assert.ok(!result.includes("\u0000"));
  assert.ok(buildPromptPack({ topic: "x".repeat(1000) }).length < 2500);
});
test("does not promise engagement or income", () => {
  const result = buildPromptPack({ topic: "new product" }).toLowerCase();
  assert.match(result, /do not promise views, sales or income/); assert.match(result, /unsupported claim/);
});
test("exports stable option lists", () => {
  assert.deepEqual(promptOptions.templates, ["Product demo", "Before / after", "Talking character", "Image poster", "Story scene"]);
  assert.ok(promptOptions.styles.includes("Realistic UGC"));
});
