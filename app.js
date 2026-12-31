import { buildPromptPack } from "./src/prompt.js";

const byId = (id) => document.getElementById(id);
const form = byId("prompt-form");
const output = byId("output");
const status = byId("status");

function values() {
  return { topic: byId("topic").value, template: byId("template").value, style: byId("style").value, audience: byId("audience").value };
}
function generate() {
  output.value = buildPromptPack(values());
  status.textContent = "Prompt pack generated. Review claims and edit before publishing.";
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
  const url = URL.createObjectURL(new Blob([output.value], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a"); link.href = url; link.download = "sceneprompt.txt"; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
generate();
