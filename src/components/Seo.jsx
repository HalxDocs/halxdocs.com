import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  AUTHOR,
  DEFAULT_IMAGE,
  SITE_NAME,
  SITE_URL,
  breadcrumbSchema,
  getRouteMeta,
  personSchema,
  websiteSchema,
} from "../lib/seo";

function setMeta(attribute, key, content) {
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

// Applies per-route title, description, social tags, canonical and JSON-LD.
// The static tags in index.html are the fallback for crawlers that do not run JS.
export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getRouteMeta(pathname);
    const url = `${SITE_URL}${meta.path}`;
    const image = meta.image ?? DEFAULT_IMAGE;

    document.title = meta.title;

    setMeta("name", "description", meta.description);
    setMeta("property", "og:title", meta.title);
    setMeta("property", "og:description", meta.description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:type", meta.type);
    setMeta("property", "og:image", image);
    setMeta("property", "og:image:width", String(meta.imageWidth ?? 1200));
    setMeta("property", "og:image:height", String(meta.imageHeight ?? 630));
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("name", "twitter:title", meta.title);
    setMeta("name", "twitter:description", meta.description);
    setMeta("name", "twitter:url", url);
    setMeta("name", "twitter:image", image);
    setMeta("name", "author", AUTHOR);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);

    let script = document.getElementById("page-schema");
    if (!script) {
      script = document.createElement("script");
      script.id = "page-schema";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [personSchema(), websiteSchema(), breadcrumbSchema(meta), ...meta.schema],
    });
  }, [pathname]);

  return null;
}
