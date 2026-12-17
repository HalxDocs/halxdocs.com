import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { getRouteMeta, SITE_URL } from "../src/lib/seo.js";
import { caseStudies } from "../src/data/caseStudies.js";
import { posts } from "../src/data/posts.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

test("canonical base is www", () => {
  assert.equal(SITE_URL, "https://www.halxdocs.com");
  assert.ok(getRouteMeta("/").schema.length > 0);
});

test("hero niche + availability don't contradict", () => {
  const hero = readFileSync(join(root, "src/components/Hero.jsx"), "utf8");
  const opportunities = readFileSync(join(root, "src/components/Opportunities.jsx"), "utf8");
  assert.ok(hero.includes("Backend reliability"));
  assert.ok(!hero.includes("Q1 2027"));
  assert.ok(opportunities.includes("Available now"));
  assert.ok(!opportunities.includes("Q1 2027"));
  assert.ok(!opportunities.includes("Sponsor me"));
});

test("dark mode is the default", () => {
  const app = readFileSync(join(root, "src/App.jsx"), "utf8");
  const index = readFileSync(join(root, "index.html"), "utf8");
  assert.ok(app.includes("useState(true)"));
  assert.ok(index.includes('classList.add("dark")'));
});

test("evaluation route + CTA exist", () => {
  const app = readFileSync(join(root, "src/App.jsx"), "utf8");
  const hero = readFileSync(join(root, "src/components/Hero.jsx"), "utf8");
  assert.ok(app.includes('path="/work/evaluate"'));
  assert.ok(hero.includes('to="/work/evaluate"'));
  const meta = getRouteMeta("/work/evaluate");
  assert.ok(meta.title.includes("10-minute evaluation"));
});

test("every case study route has SEO, a project mapping or public artifact", () => {
  for (const study of caseStudies) {
    const meta = getRouteMeta(`/work/${study.slug}`);
    assert.equal(meta.title, `${study.name} — case study — HalxDocs`);
    assert.ok(meta.description.length > 20);
    assert.ok(meta.image?.startsWith(SITE_URL + "/og/"));
    assert.ok(meta.image && existsSync(join(root, "public", meta.image.slice(SITE_URL.length))), `missing OG image for ${study.slug}`);
  }
});

test("every blog post route has SEO + OG image", () => {
  for (const post of posts) {
    const meta = getRouteMeta(post.slug);
    assert.ok(meta.title.includes(post.title));
    assert.ok(meta.description.length > 20);
    const pathname = meta.image.slice(SITE_URL.length);
    assert.ok(existsSync(join(root, "public", pathname)), `missing OG image for ${post.slug}`);
  }
});

test("Fiskana is connected", () => {
  assert.ok(caseStudies.some((study) => study.slug === "fiskana"));
  const projects = readFileSync(join(root, "src/data/projects.js"), "utf8");
  assert.ok(projects.includes('caseStudy: "fiskana"'));
  assert.ok(projects.includes("https://fiskana.africa"));
});

test("pkgV is connected", () => {
  assert.ok(caseStudies.some((study) => study.slug === "pkgv"));
  const pkgv = caseStudies.find((study) => study.slug === "pkgv");
  assert.ok(pkgv.related.some((item) => item.to === "/blog/pkgv-deep-research-phones"));
  const projects = readFileSync(join(root, "src/data/projects.js"), "utf8");
  assert.ok(projects.includes('caseStudy: "pkgv"'));
  assert.ok(projects.includes("https://github.com/HalxDocs/pkgV"));
  assert.ok(posts.some((post) => post.slug === "/blog/pkgv-deep-research-phones"));
  assert.ok(!posts.some((post) => post.slug === "/blog/scan-before-you-run-pkgv"));
  const app = readFileSync(join(root, "src/App.jsx"), "utf8");
  assert.ok(app.includes('path="/blog/pkgv-deep-research-phones"'));
  assert.ok(!app.includes('path="/blog/scan-before-you-run-pkgv"'));
});

test("Halx Engineering Skills is connected", () => {
  assert.ok(caseStudies.some((study) => study.slug === "engineering-skills"));
  const projectsSrc = readFileSync(join(root, "src/data/projects.js"), "utf8");
  assert.ok(projectsSrc.includes('caseStudy: "engineering-skills"'));
  assert.ok(projectsSrc.includes("https://github.com/HalxDocs/my-engineering-skills"));
  const order = ["Fiskana", "reqit", "pkgV", "DLQ Inspector", "Halx Engineering Skills", "Aegis"];
  const positions = order.map((title) => projectsSrc.indexOf(`title: "${title}"`));
  assert.ok(positions.every((pos) => pos >= 0), "missing a featured project title");
  assert.deepEqual([...positions].sort((a, b) => a - b), positions, "featured order changed");
});

test("reqit links Agent Lens", () => {
  const reqit = caseStudies.find((study) => study.slug === "reqit");
  assert.ok(reqit.related.some((item) => item.to === "/blog/agent-lens-poisoned-mcp-tools"));
});

test("no apex links", () => {
  const sources = readFileSync(join(root, "src/pages/blog/RaftPost.jsx"), "utf8");
  assert.ok(!sources.includes("https://halxdocs.com"));
});

test("resume PDF exists and is real", () => {
  const pdf = readFileSync(join(root, "public/resume.pdf"));
  assert.ok(pdf.subarray(0, 5).toString() === "%PDF-");
});

test("sitemap contains all routes, no duplicates", () => {
  execFileSync("node", ["scripts/generate-sitemap.mjs"], { cwd: root });
  const xml = readFileSync(join(root, "public/sitemap.xml"), "utf8");
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.equal(new Set(locs).size, locs.length);
  for (const required of ["/", "/work", "/work/evaluate", "/blog", "/api-graveyard", "/guestbook"]) {
    assert.ok(locs.includes(SITE_URL + required), `sitemap missing ${required}`);
  }
  for (const study of caseStudies) assert.ok(locs.includes(`${SITE_URL}/work/${study.slug}`));
  for (const post of posts) assert.ok(locs.includes(SITE_URL + post.slug));
});
