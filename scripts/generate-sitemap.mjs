import { writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { caseStudies } from "../src/data/caseStudies.js";
import { posts } from "../src/data/posts.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = resolve(root, "public/sitemap.xml");
const SITE = "https://www.halxdocs.com";
const lastmod = new Date().toISOString().slice(0, 10);

const routes = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/work", changefreq: "weekly", priority: "0.9" },
  { path: "/work/evaluate", changefreq: "monthly", priority: "0.8" },
  ...caseStudies.map((study) => ({ path: `/work/${study.slug}`, changefreq: "monthly", priority: "0.8" })),
  { path: "/blog", changefreq: "weekly", priority: "0.9" },
  ...posts.map((post) => ({ path: post.slug, changefreq: "monthly", priority: "0.7" })),
  { path: "/api-graveyard", changefreq: "monthly", priority: "0.6" },
  { path: "/guestbook", changefreq: "monthly", priority: "0.5" },
];

function escapeXml(value) {
  return value.replace(/[<>&'"]/g, (char) => ({
    "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;",
  })[char]);
}

const urls = routes.map((route) => `  <url>
    <loc>${escapeXml(SITE + route.path)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`).join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

writeFileSync(output, xml);
console.log(`wrote ${output} with ${routes.length} urls`);
