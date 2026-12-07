import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const html = resolve(root, "scripts/resume.html");
const out = resolve(root, "public/resume.pdf");

mkdirSync(dirname(out), { recursive: true });

execFileSync(
  "/usr/bin/google-chrome",
  [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    `--print-to-pdf=${out}`,
    "--no-pdf-header-footer",
    `file://${html}`,
  ],
  { stdio: "inherit" }
);

console.log(`wrote ${out}`);
