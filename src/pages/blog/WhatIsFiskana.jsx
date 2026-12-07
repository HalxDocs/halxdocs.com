import { Link } from "react-router-dom";
import LikeButton from "../../components/LikeButton";

const audience = [
  ["A business owner issuing invoices", "Add 7.5% VAT automatically and keep records you can export."],
  ["An accountant filing for clients", "Check Rev360 figures across clients and keep dated evidence of attempts."],
  ["A developer building invoicing software", "Soon: test invoices and get sourced tax rules before enforcement."],
];

const plans = [
  ["Free", "₦0", "1 seat, 100 invoices a month, free Health Check headline"],
  ["Starter", "₦3,000 once for 30 days", "2 seats, 300 invoices, full in-app report"],
  ["Pro", "₦7,000 once for 30 days", "5 seats, 1,200 invoices, deadline alerts"],
  ["Business", "₦18,000 once for 30 days", "15+ seats, unlimited invoices, API access, audit export"],
];

const limits = [
  "No filing or submission to NRS.",
  "No IRN or filing QR today; those come from a real filing.",
  "No tax payment or custody of tax money.",
  "No Rev360 access — figures are typed by you.",
  "No NRS accreditation, waiver guarantee or dispute outcome promise.",
  "No capital allowances, minimum-effective-tax or petroleum computation in the CIT check.",
];

export default function WhatIsFiskana() {
  return (
    <article
      className="pt-12 pb-20"
      style={{ background: "var(--bg)", color: "var(--text)", minHeight: "100vh" }}
    >
      <div className="mx-auto max-w-[640px] px-5">
        <BackLink />

        <div className="flex items-center gap-3 mb-8">
          <span
            className="font-mono"
            style={{
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "var(--text-muted)",
              fontWeight: 600,
            }}
          >
            Product
          </span>
          <span style={{ width: 12, height: 1, background: "var(--border)", display: "block" }} />
          <span className="font-mono" style={{ fontSize: 11, color: "var(--text-muted)" }}>
            December 2026
          </span>
          <span style={{ width: 12, height: 1, background: "var(--border)", display: "block" }} />
          <span className="font-mono" style={{ fontSize: 11, color: "var(--text-muted)" }}>
            8–10 min read
          </span>
        </div>

        <h1
          className="mb-4"
          style={{
            fontSize: 26,
            fontWeight: 500,
            letterSpacing: "-0.02em",
            lineHeight: 1.2,
            color: "var(--text)",
          }}
        >
          What Fiskana Is and What It Actually Does
        </h1>

        <p style={{ fontSize: "14px", lineHeight: 1.6, color: "var(--text-muted)", marginBottom: 40 }}>
          A plain description of the product, including the line it does not cross.
        </p>

        <Prose>
          <p>
            Fiskana is tax-compliance software for Nigeria. It is built for two groups:
            businesses that issue VAT invoices, and the accountants who file for several
            of those businesses. The idea is simple — take the manual, error-prone parts
            of VAT work and make them calm and visible, without pretending to be the tax
            authority.
          </p>

          <div className="article-callout">
            <p>If you remember one sentence, make it this:</p>
            <strong>Fiskana prepares and checks. You file.</strong>
          </div>

          <Section n="00" title="The boundary first">
            <p>
              Fiskana prepares invoices, keeps records and checks figures. It does not
              file to NRS yet, return an IRN or filing QR, pay tax, or claim
              accreditation. Direct filing is coming soon — after a real, proven
              integration.
            </p>
            <p>
              That boundary is not a missing feature we are hiding. It is the first
              product decision, because the tempting shortcut — draw an IRN and a QR
              code, let the demo look finished — would be a lie.
            </p>
          </Section>

          <Section n="01" title="Who it is for">
            <Table rows={audience} heads={["If you are", "Fiskana helps you"]} />
          </Section>

          <Section n="02" title="Invoicing — the record layer">
            <p>
              You type what you sold. Fiskana adds VAT at 7.5%, works out the totals and
              saves a clean record. Issued invoices are locked — a correction is a
              separate, immutable credit note, so the history never quietly rewrites
              itself.
            </p>
            <p>
              <strong>Scan from book:</strong> paste Excel or Word rows, or photograph a
              page. OCR runs in your browser and you confirm before anything is saved.
            </p>
            <p>
              <strong>Share links:</strong> a read-only link lets your customer view an
              invoice without signing in.
            </p>
            <p>
              <strong>Exports:</strong> CSV and PDF, with a PIN step-up for sensitive
              exports.
            </p>
            <p>
              <strong>No fake artefacts:</strong> an IRN and filing QR appear only after
              a real filing exists.
            </p>
          </Section>

          <Section n="03" title="Compliance Health Check — the free first step">
            <p>
              Go to <code>/health-check</code>, type your turnover and a few answers
              about what you have filed. No signup, no document upload.
            </p>
            <p>
              The result separates confirmed exposure from estimated exposure. It never
              blends them into one scary number. You get a score, a year-by-year
              position, findings with the actual statute behind them, a next-30-days
              calendar and a fix list.
            </p>
            <p>
              The headline and score are free. The full PDF is delivered by email; the
              full in-app report unlocks on a paid 30-day plan. Every figure is published
              with its source and confidence at <code>/tax-rules-2026</code>.
            </p>
          </Section>

          <Section n="04" title="Rev360 Rescue — the comparison layer">
            <p>
              This is for the moment a client says “the portal shows something strange”.
              You type what NRS shows — Fiskana has no access to Rev360.
            </p>
            <p>
              <strong>Penalty and Ledger Check:</strong> enter up to 12 periods — dates,
              tax, payments, penalty shown and WHT credits. Fiskana recomputes the
              penalty from the cited rule set and reports the size of the difference. It
              flags liabilities that should not exist, unclaimed WHT credits, missing
              receipts, duplicate WHT references and TIN or business-name mismatches.
            </p>
            <p>
              <strong>Computation Check:</strong> before a CIT upload, enter figures from
              the finalised accounts. Fiskana computes expected CIT (30%, or 0% for a
              small company) and the 4% Development Levy, then compares with five
              figures copied from Rev360. It catches a portal nil-tax result with a
              “hold the submission” warning, missing other income, a levy on the wrong
              base, WHT problems and ₦&apos;000-versus-₦ unit errors. A seven-document
              pre-upload checklist prevents rejected CIT files.
            </p>
            <p>
              Every result prints rule IDs, legal references, confidence and “pending
              practitioner review”. A pass is not NRS acceptance.
            </p>
          </Section>

          <Section n="05" title="Evidence Log — proof when things go wrong">
            <p>
              Portals fail. Payments appear unpaid. Penalties arrive for filings nobody
              completed. The Evidence Log records what actually happened, with a
              timestamp and a Rev360 reference.
            </p>
            <p>
              <strong>Log an attempt:</strong> login, submit, pay, upload schedule or a
              payment-status check.
            </p>
            <p>
              Attempts are append-only. Corrections are added as notes, never edits.
            </p>
            <p>
              The “Payment posted?” checker gives a dated six-step checklist and keeps
              your bank receipt reference.
            </p>
            <p>
              A waiver or extension letter can be drafted from selected attempts — for
              the accountant to review and sign. A waiver is at NRS&apos;s discretion.
            </p>
          </Section>

          <Section n="06" title="Teams, admin and alerts">
            <p>
              Businesses invite team members with owner, admin or member roles.
              Accountants get a portal listing every business they act for, with one
              click to switch which business the tools operate on.
            </p>
            <p>
              Threshold alerts, deadline reminders and plan-expiry notices arrive by
              email and in the in-app bell. SMS is only for OTP and security messages. A
              separate admin console has a customer directory, broadcasts, newsletter
              management and an outreach tracker — passwordless, with an emailed code
              and an operator-set PIN.
            </p>
          </Section>

          <Section n="07" title="Pricing, plainly">
            <Table rows={plans} heads={["Plan", "Price", "What you get"]} />
            <p>
              No auto-renew. A plan pays for Fiskana only — never your tax bill.
            </p>
          </Section>

          <Section n="08" title="What Fiskana does not do">
            <ul className="article-list">
              {limits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section n="09" title="What is next">
            <p>
              Direct filing to NRS, once an approved channel is proven. Accountant
              evidence packs and document drafts. A developer platform — E-invoice
              Preflight, a Tax Rules API and signed compliance webhooks — so software
              vendors can test before enforcement reaches medium taxpayers in January
              2027.
            </p>
            <p>
              The whole idea: Fiskana is honest about the boundary. It does the VAT
              arithmetic, keeps the records and checks the portal&apos;s answer against
              sourced rules. The submission stays with the person accountable for it.
            </p>
          </Section>

          <div style={{ display: "flex", flexDirection: "column", gap: 10, margin: "32px 0" }}>
            <a
              href="https://fiskana.africa"
              target="_blank"
              rel="noreferrer"
              className="font-mono"
              style={{ fontSize: 11.5, color: "var(--text)", textDecoration: "underline", textUnderlineOffset: 3 }}
            >
              fiskana.africa
            </a>
          </div>

          <p style={{ marginTop: 32, fontWeight: 600, color: "var(--text)" }}>
            — HalxDocs ·{" "}
            <a href="https://www.halxdocs.com" style={{ color: "var(--text)", textDecoration: "underline", textUnderlineOffset: 3 }}>
              halxdocs.com
            </a>{" "}
            ·{" "}
            <a href="https://x.com/HalxDocs" target="_blank" rel="noreferrer" style={{ color: "var(--text)", textDecoration: "underline", textUnderlineOffset: 3 }}>
              @HalxDocs
            </a>
          </p>
        </Prose>

        <LikeButton slug="/blog/what-is-fiskana" />
      </div>
    </article>
  );
}

function BackLink() {
  return (
    <Link
      to="/blog"
      className="font-mono inline-flex items-center gap-2 mb-12 transition-colors"
      style={{
        fontSize: 11,
        textTransform: "uppercase",
        letterSpacing: "0.18em",
        color: "var(--text-muted)",
        fontWeight: 600,
        textDecoration: "none",
      }}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 12H5M12 19l-7-7 7-7" />
      </svg>
      All writing
    </Link>
  );
}

function Section({ n, title, children }) {
  return (
    <section style={{ marginTop: 36 }}>
      <h2
        style={{
          fontSize: 15,
          fontWeight: 600,
          letterSpacing: "-0.01em",
          lineHeight: 1.35,
          color: "var(--text)",
          margin: "0 0 14px",
          paddingTop: 18,
          borderTop: "1px solid var(--border)",
        }}
      >
        <span className="font-mono" style={{ fontSize: 10.5, color: "var(--text-dim)", marginRight: 10 }}>
          {n}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Table({ heads, rows }) {
  return (
    <div className="article-table-wrap">
      <table className="article-table">
        <thead>
          <tr>
            {heads.map((head) => (
              <th key={head}>{head}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell) => (
                <td key={cell}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Prose({ children }) {
  return (
    <div
      style={{ fontSize: "14px", lineHeight: 1.7, color: "var(--text-muted)" }}
      className="prose-content fiskana-post"
    >
      {children}
      <style>{`
        .fiskana-post > p, .fiskana-post section p { margin-bottom: 1.4em; }
        .fiskana-post strong { color: var(--text); font-weight: 600; }
        .fiskana-post code {
          font-family: var(--font-mono, ui-monospace, monospace);
          font-size: 0.88em;
          color: var(--text);
          background: rgba(127, 127, 127, 0.12);
          padding: 1px 5px;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
}
