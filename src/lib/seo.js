import { caseStudies } from "../data/caseStudies.js";
import { posts } from "../data/posts.js";

export const SITE_URL = "https://www.halxdocs.com";
export const SITE_NAME = "HalxDocs";
export const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;
export const AUTHOR = "HalxDocs";

const DEFAULT_DESCRIPTION =
  "Backend-focused engineer working on distributed systems and developer tools. " +
  "Case studies on reqit, DLQ Inspector, Aegis, Myshoplet and 274Lab, plus notes on " +
  "spacecraft software research. Open to backend, platform and software engineering work.";

// Person and WebSite are shared by every page.
export function personSchema() {
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: AUTHOR,
    url: SITE_URL,
    jobTitle: "Backend-Focused Software Engineer",
    description:
      "Backend-focused software engineer building APIs, distributed systems and developer tools in Go and TypeScript. Currently researching spacecraft software alongside distributed systems.",
    knowsAbout: [
      "Go",
      "TypeScript",
      "Distributed systems",
      "Backend engineering",
      "Platform engineering",
      "API design",
      "Message queues",
      "Dead-letter queues",
      "PostgreSQL",
      "Raft consensus",
      "Developer tools",
      "Git-native tooling",
      "Spacecraft flight software",
      "CubeSats",
      "Mission verification",
    ],
    nationality: "Nigerian",
    email: "halxdocs@gmail.com",
    sameAs: [
      "https://x.com/HalxDocs",
      "https://github.com/HalxDocs",
      "https://www.linkedin.com/in/halx-docs-633272344",
      "https://medium.com/@halxdocs",
      "https://www.npmjs.com/~halxdocs",
    ],
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    alternateName: "halxdocs",
    description: DEFAULT_DESCRIPTION,
    author: { "@id": `${SITE_URL}/#person` },
    inLanguage: "en-US",
  };
}

function webPageSchema(meta) {
  return {
    "@type": "WebPage",
    "@id": `${SITE_URL}${meta.path}#webpage`,
    url: `${SITE_URL}${meta.path}`,
    name: meta.title,
    description: meta.description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#person` },
    inLanguage: "en-US",
  };
}

export function breadcrumbSchema(meta) {
  const items = [{ name: "Home", item: `${SITE_URL}/` }];
  if (meta.path !== "/") {
    if (meta.path.startsWith("/work/") && meta.path !== "/work/evaluate") {
      items.push({ name: "Work", item: `${SITE_URL}/work` });
    } else if (meta.path.startsWith("/work")) {
      items.push({ name: "Work", item: `${SITE_URL}/work` });
    }
    if (meta.path.startsWith("/blog/")) {
      items.push({ name: "Writing", item: `${SITE_URL}/blog` });
    }
    items.push({ name: meta.title.split(" — ")[0], item: `${SITE_URL}${meta.path}` });
  }

  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}

function articleSchema(meta, kind) {
  return {
    "@type": kind,
    "@id": `${SITE_URL}${meta.path}#article`,
    headline: meta.title,
    description: meta.description,
    datePublished: meta.dateISO,
    dateModified: meta.dateISO,
    author: { "@id": `${SITE_URL}/#person` },
    publisher: { "@id": `${SITE_URL}/#person` },
    mainEntityOfPage: { "@id": `${SITE_URL}${meta.path}#webpage` },
    url: `${SITE_URL}${meta.path}`,
    inLanguage: "en-US",
  };
}

function ogImageForPath(path) {
  if (path === "/") return `${SITE_URL}/og-image.png`;
  if (path === "/work") return `${SITE_URL}/og/work.png`;
  if (path === "/work/evaluate") return `${SITE_URL}/og/evaluate.png`;
  if (path.startsWith("/work/")) {
    const slug = path.split("/")[2];
    return `${SITE_URL}/og/work-${slug}.png`;
  }
  if (path === "/blog") return `${SITE_URL}/og/blog.png`;
  if (path.startsWith("/blog/")) {
    const slug = path.split("/").pop();
    const post = posts.find((item) => item.slug === path);
    if (post?.coverImage) return `${SITE_URL}${post.coverImage}`;
    return `${SITE_URL}/og/blog-${slug}.png`;
  }
  if (path === "/api-graveyard") return `${SITE_URL}/og/api-graveyard.png`;
  if (path === "/guestbook") return `${SITE_URL}/og/guestbook.png`;
  return DEFAULT_IMAGE;
}

function base(path, title, description, extra = {}) {
  return {
    path,
    title,
    description,
    type: "website",
    image: ogImageForPath(path),
    imageWidth: 1200,
    imageHeight: 630,
    schema: [webPageSchema({ path, title, description })],
    ...extra,
  };
}

// Everything the head needs for a given route.
export function getRouteMeta(pathname) {
  const path = pathname.replace(/\/$/, "") || "/";

  if (path === "/") {
    return base(
      "/",
      "HalxDocs — Backend-Focused Software Engineer | Go, Distributed Systems, Developer Tools",
      DEFAULT_DESCRIPTION,
      {
        schema: [webPageSchema({ path: "/", title: "HalxDocs", description: DEFAULT_DESCRIPTION })],
      }
    );
  }

  if (path === "/work") {
    return base(
      "/work",
      "Engineering case studies — HalxDocs",
      "Eight engineering case studies: Fiskana, reqit, pkgV, DLQ Inspector, Halx Engineering Skills, Aegis, Myshoplet and 274Lab. Architecture, decisions, trade-offs, what broke and what changed."
    );
  }

  if (path === "/work/evaluate") {
    return base(
      path,
      "10-minute evaluation — HalxDocs",
      "Evaluate my engineering work in ten minutes. One repo, what to inspect, backend vs founder proof, and what I would build in 30 days."
    );
  }

  if (path.startsWith("/work/")) {
    const slug = path.split("/")[2];
    const study = caseStudies.find((item) => item.slug === slug);
    if (study) {
      return base(
        path,
        `${study.name} — case study — HalxDocs`,
        study.summary,
        { schema: [webPageSchema({ path, title: `${study.name} — case study`, description: study.summary }), articleSchema({ path, title: `${study.name} — case study`, description: study.summary, dateISO: "2026-11-20" }, "TechArticle")] }
      );
    }
  }

  if (path === "/blog") {
    return base(
      "/blog",
      "Writing — HalxDocs",
      "Notes from the build: distributed systems, Go, API engines, deterministic simulation and the failures that taught me the most."
    );
  }

  if (path.startsWith("/blog/")) {
    const post = posts.find((item) => item.slug === path);
    if (post) {
      return base(
        path,
        `${post.title} — HalxDocs`,
        post.excerpt,
        {
          schema: [webPageSchema({ path, title: post.title, description: post.excerpt }), articleSchema({ path, title: post.title, description: post.excerpt, dateISO: post.dateISO }, "BlogPosting")],
          imageWidth: post.coverImage ? 1600 : 1200,
          imageHeight: post.coverImage ? 900 : 630,
        }
      );
    }
  }

  if (path === "/api-graveyard") {
    return base(
      path,
      "API Graveyard — HalxDocs",
      "A searchable archive of API shutdowns and the migration notes they left behind."
    );
  }

  if (path === "/guestbook") {
    return base(path, "Guestbook — HalxDocs", "Leave a note. A small guestbook backed by a real Go service.");
  }

  return base(path, "Page not found — HalxDocs", "That page does not exist on halxdocs.com.", {
    schema: [{ "@type": "WebPage", "@id": `${SITE_URL}${path}#webpage`, url: `${SITE_URL}${path}`, name: "Page not found", isPartOf: { "@id": `${SITE_URL}/#website` } }],
  });
}
