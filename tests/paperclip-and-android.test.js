import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = path.resolve(import.meta.dirname, "..");

test("paperclip adapter manifest and SKILL.md are valid", () => {
  const adapter = JSON.parse(fs.readFileSync(path.join(root, "paperclip/adapter.json"), "utf8"));
  assert.equal(adapter.adapterType, "process");
  assert.equal(adapter.command, "node");
  const skill = fs.readFileSync(path.join(root, adapter.skill), "utf8");
  assert.match(skill, /^---\s*\nname:\s*sceneprompt-pack/m);
});

test("paperclip heartbeat outputs schema-versioned prompt pack with noGuarantee", () => {
  const out = execFileSync("node", ["paperclip/heartbeat.mjs"], {
    cwd: root,
    env: { ...process.env, SCENEPROMPT_TOPIC: "Paperclip integration", PAPERCLIP_RUN_ID: "run-sp-1" },
    encoding: "utf8"
  });
  const parsed = JSON.parse(out);
  assert.equal(parsed.adapter, "sceneprompt");
  assert.equal(parsed.runId, "run-sp-1");
  assert.equal(parsed.noGuarantee, true);
  assert.ok(parsed.pack?.sections);
});

test("Android manifest is offline-only and disables cleartext traffic", () => {
  const manifest = fs.readFileSync(path.join(root, "android/app/src/main/AndroidManifest.xml"), "utf8");
  assert.match(manifest, /usesCleartextTraffic="false"/);
  assert.match(manifest, /allowBackup="false"/);
  assert.ok(!manifest.includes("android.permission.INTERNET"));
});
