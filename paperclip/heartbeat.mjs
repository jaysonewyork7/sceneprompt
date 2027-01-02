#!/usr/bin/env node
import { buildPromptData } from "../src/prompt.js";

const topic = process.env.SCENEPROMPT_TOPIC || process.env.PAPERCLIP_GOAL || "Open-source AI product launch";
const format = process.env.SCENEPROMPT_FORMAT || "short-video";
const style = process.env.SCENEPROMPT_STYLE || "Clean studio";
const audience = process.env.SCENEPROMPT_AUDIENCE || "Developers and builders";

const pack = buildPromptData({ topic, format, style, audience });
console.log(JSON.stringify({
  adapter: "sceneprompt",
  runId: process.env.PAPERCLIP_RUN_ID || "local",
  agentId: process.env.PAPERCLIP_AGENT_ID || "sceneprompt-studio",
  schemaVersion: pack.schemaVersion,
  noGuarantee: pack.metadata.noGuarantee,
  pack
}, null, 2));
