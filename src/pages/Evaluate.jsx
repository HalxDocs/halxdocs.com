import { Link } from "react-router-dom";
import { trackEvent } from "../lib/analytics";

export default function Evaluate() {
  return (
    <section className="work-page">
      <p className="label" style={{ marginBottom: 12 }}>
        Evaluate
      </p>
      <h1 className="work-h1">10-minute evaluation.</h1>
      <p className="work-intro">
        Don&apos;t scan 22 repos. Pick the strongest one and check whether my work is
        actually careful, or just loud.
      </p>

      <section className="cs-section">
        <h2>What to inspect</h2>
        <ul className="article-list">
          <li>
            <Link to="/work/reqit" onClick={() => trackEvent("evaluate", { target: "reqit" })}>
              reqit
            </Link>{" "}
            — one Go request engine across six surfaces. Look at shared fixtures, cancel
            handling, redaction, release discipline, and the fact there is no second
            implementation.
          </li>
          <li>
            <Link to="/work/dlq-inspector" onClick={() => trackEvent("evaluate", { target: "dlq-inspector" })}>
              DLQ Inspector
            </Link>{" "}
            — publish-before-delete replay, per-message state, dry-run accuracy, rate
            limits, audit output, poison-message isolation.
          </li>
          <li>
            <Link to="/work/aegis" onClick={() => trackEvent("evaluate", { target: "aegis" })}>
              Aegis
            </Link>{" "}
            — prove the guard can detect drift; check deterministic encoding and negative
            fixtures, not just green output.
          </li>
          <li>
            <a
              href="https://github.com/HalxDocs/nocaeb"
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent("evaluate", { target: "nocaeb" })}
            >
              nocaeb
            </a>{" "}
            — deterministic simulation, trace format, ADRs, one commit per decision.
          </li>
        </ul>
      </section>

      <section className="cs-section">
        <h2>A concrete 10 minutes</h2>
        <ol className="article-list">
          <li>Clone reqit. Find the test that would fail if the core engine broke. (1 min)</li>
          <li>Find how cancellation, timeout, and redaction are tested. (2 min)</li>
          <li>Open the case study. See whether trade-offs are honest. (2 min)</li>
          <li>Find a choice I made and disagree with it. Better yet, a choice I missed. (2 min)</li>
          <li>Check the commit history or ADRs for why, not just what. (3 min)</li>
        </ol>
      </section>

      <section className="cs-section">
        <h2>Backend work vs founder work</h2>
        <p>
          Backend proof: Go and TypeScript APIs, queues, idempotency, reliability,
          observability, PostgreSQL, Redis, CI, safe recovery, developer tools.
        </p>
        <p>
          Founder proof: <Link to="/work/fiskana">Fiskana</Link> — Nigerian VAT +
          Rev360 checks, immutable records, honest boundaries, sourced rules, signed
          payment webhooks, no fake filing. Founder experience shows product judgment;
          reqit and DLQ Inspector show engineering depth.
        </p>
      </section>

      <section className="cs-section">
        <h2>What I&apos;d build first in 30 days</h2>
        <p>
          Pick a real failure your team keeps hitting — a flaky webhook, a stuck DLQ, a
          confusing CI path, an API consumer breaking on retries, a runbook that can&apos;t
          be trusted. I&apos;d reproduce it, find the smallest honest fix, add the test or
          instrumentation, ship it, and write down the decision.
        </p>
      </section>

      <div className="work-cta">
        <div>
          <h2>Send me a real problem.</h2>
          <p>
            A backend service, queue, API, incident, or public repo. I&apos;ll reply with
            concrete findings, not a generic pitch.
          </p>
        </div>
        <div className="work-cta-actions">
          <a
            href="https://cal.com/halxdocs"
            target="_blank"
            rel="noreferrer"
            className="cta-btn"
            onClick={() => trackEvent("book_call", { source: "evaluate" })}
          >
            Book a call
          </a>
          <a
            href="/resume.pdf"
            download
            className="email-link"
            onClick={() => trackEvent("resume", { source: "evaluate" })}
          >
            Download résumé
          </a>
          <a
            href="mailto:halxdocs@gmail.com"
            className="email-link"
            onClick={() => trackEvent("email_me", { source: "evaluate" })}
          >
            Email me
          </a>
        </div>
      </div>
    </section>
  );
}
