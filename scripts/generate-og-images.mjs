import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { caseStudies } from "../src/data/caseStudies.js";
import { posts } from "../src/data/posts.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const template = resolve(root, "scripts/og-card.html");
const outDir = resolve(root, "public/og");
mkdirSync(outDir, { recursive: true });

function render(name, kicker, title, sub, tag = "") {
  const url = `file://${template}?kicker=${encodeURIComponent(kicker)}&title=${encodeURIComponent(title)}&sub=${encodeURIComponent(sub)}&tag=${encodeURIComponent(tag)}`;
  const output = resolve(outDir, `${name}.png`);
  execFileSync(
    "/usr/bin/google-chrome",
    ["--headless=new", "--no-sandbox", "--disable-gpu", `--screenshot=${output}`, "--window-size=1200,630", "--virtual-time-budget=800", url],
    { stdio: "ignore" }
  );
  console.log(`og/${name}.png`);
}

render("work", "Case studies", "How the systems actually work.", "Architecture, decisions, trade-offs, and what broke.");
render("blog", "Writing", "Notes from the build.", "Failure stories, engineering choices, and what I got wrong.");
render("evaluate", "Evaluation", "10-minute evaluation.", "Evaluate my engineering work in ten minutes.");
render("api-graveyard", "Archive", "API Graveyard", "A searchable archive of API shutdowns and migration notes.");
render("guestbook", "Guestbook", "Leave a note.", "A small guestbook backed by a real Go service.");

for (const study of caseStudies) {
  render(`work-${study.slug}`, study.kicker ?? "Case study", study.name, study.summary ?? "", study.category ?? "");
}

for (const post of posts) {
  const name = `blog-${post.slug.split("/").pop()}`;
  render(name, post.tag ?? "Writing", post.title, post.excerpt ?? "");
}
