import { buildPromptData, buildPromptPack } from "./src/prompt.js";

const byId = (id) => document.getElementById(id);
const form = byId("prompt-form");
const output = byId("output");
const status = byId("status");

function values() {
  return { topic: byId("topic").value, template: byId("template").value, style: byId("style").value, audience: byId("audience").value };
}
function generate() {
  output.value = buildPromptPack(values());
  status.textContent = "Prompt pack generated locally. Review claims and edit before publishing.";
}
function download(filename, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
form.addEventListener("submit", (event) => { event.preventDefault(); generate(); });
byId("copy").addEventListener("click", async () => {
  if (!output.value) generate();
  try {
    await navigator.clipboard.writeText(output.value);
    status.textContent = "Copied prompt pack to clipboard.";
  } catch {
    output.focus(); output.select();
    status.textContent = "Clipboard access unavailable. Select the text and copy it manually.";
  }
});
byId("download").addEventListener("click", () => {
  if (!output.value) generate();
  download("sceneprompt.txt", output.value, "text/plain;charset=utf-8");
});
byId("download-json").addEventListener("click", () => {
  const data = buildPromptData(values());
  download("sceneprompt-agent-pack.json", JSON.stringify(data, null, 2), "application/json;charset=utf-8");
  status.textContent = "Exported structured JSON for agents. Review all claims before use.";
});
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
generate();
