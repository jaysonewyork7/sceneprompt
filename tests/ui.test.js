import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");

test("the generator exposes labelled inputs and a live status region", () => {
  for (const id of ["topic", "template", "style", "audience", "output"]) {
    assert.match(html, new RegExp(`for=["']${id}["']`), `missing label for ${id}`);
    assert.match(html, new RegExp(`id=["']${id}["']`), `missing control ${id}`);
  }
  assert.match(html, /role=["']status["']/);
  assert.match(html, /aria-live=["']polite["']/);
});

test("the agent JSON export control is present and wired to structured data", () => {
  assert.match(html, /id=["']download-json["']/);
  assert.match(html, /Export JSON \(agents\)/);
  assert.match(app, /byId\(["']download-json["']\)/);
  assert.match(app, /buildPromptData\(values\(\)\)/);
  assert.match(app, /application\/json;charset=utf-8/);
});

test("the static page loads only its local module and has no remote runtime", () => {
  assert.match(html, /src=["']\.\/app\.js["']/);
  assert.doesNotMatch(html, /<script[^>]+src=["']https?:/i);
  assert.doesNotMatch(html, /<link[^>]+href=["']https?:/i);
  assert.doesNotMatch(app, /fetch\s*\(|XMLHttpRequest|sendBeacon/);
});
