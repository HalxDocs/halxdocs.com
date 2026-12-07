import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { trackEvent } from "../lib/analytics";

function NameLink({ href, mark = false, children, onClick }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        color: "var(--text)",
        textDecoration: "underline",
        textUnderlineOffset: 3,
        fontWeight: 500,
      }}
    >
      {mark && <AegisMark />}
      {children}
    </a>
  );
}

// The mark is inline so it inherits the text colour and survives both themes;
// the standalone aegis.svg is white and disappears on the light background.
function AegisMark() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flexShrink: 0, marginBottom: 1 }}
    >
      <path d="M24 10.4 10.8 36.2" opacity="0.9" />
      <path d="M24 10.4 37.2 36.2" opacity="0.9" />
      <path d="M12.6 36.2h7.2" opacity="0.35" />
      <path d="M28.2 36.2h7.2" opacity="0.35" />
      <path d="M2 24h11l4-6.5 4.5 13 4-6.5H46" opacity="0.95" />
      <circle cx="24" cy="8" r="2.6" fill="currentColor" stroke="none" />
      <circle cx="8" cy="38" r="2.6" fill="currentColor" stroke="none" />
      <circle cx="40" cy="38" r="2.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Hero() {
  const links = [
    { label: "GitHub", href: "https://github.com/HalxDocs" },
    { label: "X", href: "https://x.com/HalxDocs" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/halx-docs-633272344" },
  ];

  return (
    <section
      style={{
        maxWidth: 640,
        margin: "0 auto",
        padding: "72px 20px 0",
        color: "var(--text)",
      }}
    >
      <a
        href="https://fiskana.africa"
        target="_blank"
        rel="noreferrer"
        className="launch-banner"
        onClick={() => trackEvent("fiskana", { source: "hero_banner" })}
      >
        <span className="launch-banner-tag font-mono">NEW</span>
        <span className="launch-banner-text">Just launched Fiskana</span>
        <span className="launch-banner-cta">
          Check it out
          <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" />
        </span>
      </a>

      <h1
        style={{
          fontSize: "clamp(30px, 6vw, 38px)",
          fontWeight: 600,
          letterSpacing: "-0.03em",
          lineHeight: 1.15,
          marginBottom: 16,
        }}
      >
        HalxDocs.
      </h1>

      <div
        style={{
          fontSize: 14,
          lineHeight: 1.7,
          color: "var(--text-muted)",
          display: "flex",
          flexDirection: "column",
          gap: 6,
          marginBottom: 24,
        }}
      >
        <p style={{ margin: 0 }}>
          Backend reliability in Go and TypeScript. I build APIs, message pipelines, and
          developer tools that make failure visible instead of discovering it in
          production.
        </p>
        <p
          style={{
            margin: 0,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            columnGap: 6,
            rowGap: 2,
          }}
        >
          <span>Creator of</span>
          <NameLink href="https://reqit.dev" onClick={() => trackEvent("project", { name: "reqit", source: "hero" })}>reqit</NameLink>
          <span>and</span>
          <NameLink href="https://aegis-labx.vercel.app/" mark onClick={() => trackEvent("project", { name: "Aegis", source: "hero" })}>
            Aegis
          </NameLink>
        </p>
        <p
          style={{
            margin: 0,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            columnGap: 6,
            rowGap: 2,
          }}
        >
          <span>Founder of</span>
          <a
            href="https://fiskana.africa"
            target="_blank"
            rel="noreferrer"
            className="founder-link"
            onClick={() => trackEvent("fiskana", { source: "founder" })}
          >
            <img src="/fiskana-icon.png" alt="" aria-hidden="true" />
            Fiskana
          </a>
        </p>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 18,
          marginBottom: 8,
        }}
      >
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            style={{
              fontSize: 13,
              color: "var(--text-muted)",
              textDecoration: "none",
              transition: "color 0.15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "var(--text)";
              e.currentTarget.style.textDecoration = "underline";
              e.currentTarget.style.textUnderlineOffset = 4;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "var(--text-muted)";
              e.currentTarget.style.textDecoration = "none";
            }}
          >
            {l.label}
          </a>
        ))}

        <a
          href="https://cal.com/halxdocs"
          target="_blank"
          rel="noreferrer"
          className="cta-btn"
          onClick={() => trackEvent("book_call", { source: "hero" })}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translate(2px, 2px)";
            e.currentTarget.style.boxShadow = "1px 1px 0 var(--text)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translate(0, 0)";
            e.currentTarget.style.boxShadow = "3px 3px 0 var(--text)";
          }}
        >
          Book a call
        </a>
        <Link
          to="/work/evaluate"
          className="email-link"
          onClick={() => trackEvent("evaluate", { source: "hero" })}
        >
          10-minute evaluation
        </Link>
        <a
          href="/resume.pdf"
          download
          className="email-link"
          onClick={() => trackEvent("resume", { source: "hero" })}
        >
          Download résumé
        </a>
        <Link
          to="/work/reqit"
          className="email-link"
          onClick={() => trackEvent("case_study", { slug: "reqit", source: "hero" })}
        >
          See reqit case study
        </Link>
      </div>
    </section>
  );
}
