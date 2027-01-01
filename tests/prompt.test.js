import test from "node:test";
import assert from "node:assert/strict";
import { buildPromptData, buildPromptPack, promptOptions } from "../src/prompt.js";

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
  assert.ok(promptOptions.templates.includes("Tutorial"));
  assert.ok(promptOptions.styles.includes("Documentary"));
  assert.ok(promptOptions.audiences.includes("developers"));
});
test("builds a structured agent payload with explicit metadata", () => {
  const generatedAt = new Date("2027-01-01T00:00:00.000Z");
  const data = buildPromptData({ topic: "Northlight", template: "Tutorial", style: "Documentary", audience: "developers" }, { now: generatedAt });
  assert.equal(data.schemaVersion, "1.0.0");
  assert.equal(data.metadata.license, "Apache-2.0");
  assert.equal(data.metadata.noGuarantee, true);
  assert.equal(data.metadata.generatedAt, generatedAt.toISOString());
  assert.equal(data.input.topic, "Northlight");
  assert.ok(Array.isArray(data.sections.script));
  assert.ok(Array.isArray(data.sections.publishingChecklist));
  assert.match(JSON.stringify(data).toLowerCase(), /no backend/);
});
test("JSON sections preserve safe input and bounded values", () => {
  const data = buildPromptData({ topic: "x".repeat(500), audience: "y".repeat(300) });
  assert.equal(data.input.topic.length, 240);
  assert.equal(data.input.audience.length, 160);
  assert.equal(data.metadata.noGuarantee, true);
});
