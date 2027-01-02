import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "dist");

const SITE_PATHS = [
  "index.html",
  "app.js",
  "src",
  "schema",
  "manifest.webmanifest",
  "sw.js",
  "icon.svg",
  "AGENTS.md",
  "llms.txt",
  "README.md",
  "LICENSE",
  "robots.txt"
];

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

for (const rel of SITE_PATHS) {
  const src = join(root, rel);
  if (!existsSync(src)) {
    throw new Error(`Missing required site asset: ${rel}`);
  }
  cpSync(src, join(outDir, rel), { recursive: true });
}

console.log(`Built clean static site bundle in dist/ (${SITE_PATHS.length} entries).`);
