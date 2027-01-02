import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildPromptData, promptOptions } from "../src/prompt.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(join(root, rel), "utf8");

function selectOptions(html, id) {
  const match = html.match(new RegExp(`<select[^>]*id=["']${id}["'][^>]*>([\\s\\S]*?)</select>`));
  assert.ok(match, `missing select#${id}`);
  return [...match[1].matchAll(/<option[^>]*>([^<]+)<\/option>/g)].map((m) => m[1].trim());
}

test("index.html select options stay in exact sync with promptOptions", () => {
  const html = read("index.html");
  assert.deepEqual(selectOptions(html, "template"), promptOptions.templates);
  assert.deepEqual(selectOptions(html, "style"), promptOptions.styles);
});

test("buildPromptData conforms to schema/sceneprompt-pack.schema.json", () => {
  const schema = JSON.parse(read("schema/sceneprompt-pack.schema.json"));
  const data = buildPromptData(
    { topic: "Vantelune", template: "Launch announcement", style: "Clean tech", audience: "developers" },
    { now: new Date("2027-01-02T15:00:00.000Z") }
  );

  assert.equal(schema.$schema, "https://json-schema.org/draft/2020-12/schema");
  assert.deepEqual(Object.keys(data).sort(), [...schema.required].sort());
  assert.equal(data.schemaVersion, schema.properties.schemaVersion.const);
  assert.equal(data.product, schema.properties.product.const);

  assert.deepEqual(Object.keys(data.metadata).sort(), [...schema.properties.metadata.required].sort());
  assert.equal(data.metadata.license, schema.properties.metadata.properties.license.const);
  assert.equal(data.metadata.noGuarantee, schema.properties.metadata.properties.noGuarantee.const);
  assert.ok(!Number.isNaN(Date.parse(data.metadata.generatedAt)));
  assert.ok(data.metadata.privacy.length > 0);

  assert.deepEqual(Object.keys(data.input).sort(), [...schema.properties.input.required].sort());
  assert.deepEqual(schema.properties.input.properties.template.enum, promptOptions.templates);
  assert.deepEqual(schema.properties.input.properties.style.enum, promptOptions.styles);
  assert.ok(data.input.topic.length <= schema.properties.input.properties.topic.maxLength);
  assert.ok(data.input.audience.length <= schema.properties.input.properties.audience.maxLength);

  assert.deepEqual(Object.keys(data.sections).sort(), [...schema.properties.sections.required].sort());
  for (const key of ["hook", "videoPrompt", "imagePrompt", "caption"]) {
    assert.equal(typeof data.sections[key], "string");
    assert.ok(data.sections[key].length > 0);
  }
  for (const key of ["script", "publishingChecklist"]) {
    assert.ok(Array.isArray(data.sections[key]) && data.sections[key].length >= 1);
    assert.ok(data.sections[key].every((item) => typeof item === "string" && item.length > 0));
  }
});

test("PWA manifest, icon, service worker, and llms.txt are valid and local-only", () => {
  const manifest = JSON.parse(read("manifest.webmanifest"));
  assert.equal(manifest.short_name, "ScenePrompt");
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.start_url, "./index.html");
  assert.ok(existsSync(join(root, "icon.svg")));
  assert.match(read("icon.svg"), /<svg[\s\S]*<\/svg>/);

  const sw = read("sw.js");
  assert.match(sw, /event\.request\.method\s*!==\s*["']GET["']/);
  assert.match(sw, /url\.origin\s*!==\s*self\.location\.origin/);
  assert.doesNotMatch(sw, /https?:\/\//i);

  const llms = read("llms.txt");
  assert.match(llms, /schema\/sceneprompt-pack\.schema\.json/);
  assert.match(llms, /AGENTS\.md/);
  assert.match(llms, /Apache-2\.0/);
});

test("build script produces clean dist/ without .git or tests", () => {
  execFileSync(process.execPath, [join(root, "scripts/build-site.mjs")], { stdio: "pipe" });
  for (const rel of ["index.html", "app.js", "src/prompt.js", "schema/sceneprompt-pack.schema.json", "manifest.webmanifest", "sw.js", "icon.svg", "llms.txt", "AGENTS.md", "LICENSE", "robots.txt"]) {
    assert.ok(existsSync(join(root, "dist", rel)), `missing dist/${rel}`);
  }
  assert.ok(!existsSync(join(root, "dist", ".git")));
  assert.ok(!existsSync(join(root, "dist", "tests")));
  assert.ok(!existsSync(join(root, "dist", "package.json")));
});

test("GitHub Actions workflows avoid deprecated Node 20 action majors", () => {
  const ci = read(".github/workflows/ci.yml");
  const pages = read(".github/workflows/pages.yml");
  for (const [name, content] of [["ci.yml", ci], ["pages.yml", pages]]) {
    assert.doesNotMatch(content, /actions\/checkout@v[1-4]\b/, `${name} uses old checkout`);
    assert.doesNotMatch(content, /actions\/setup-node@v[1-4]\b/, `${name} uses old setup-node`);
  }
  assert.doesNotMatch(pages, /actions\/configure-pages@v[1-5]\b/);
  assert.doesNotMatch(pages, /actions\/upload-pages-artifact@v[1-4]\b/);
  assert.doesNotMatch(pages, /actions\/deploy-pages@v[1-4]\b/);
  assert.match(pages, /path:\s*dist\b/);
});
