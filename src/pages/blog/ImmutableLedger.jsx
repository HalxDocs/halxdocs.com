import { Link } from "react-router-dom";
import LikeButton from "../../components/LikeButton";

export default function ImmutableLedger() {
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
            System Design
          </span>
          <span style={{ width: 12, height: 1, background: "var(--border)", display: "block" }} />
          <span className="font-mono" style={{ fontSize: 11, color: "var(--text-muted)" }}>
            December 2026
          </span>
          <span style={{ width: 12, height: 1, background: "var(--border)", display: "block" }} />
          <span className="font-mono" style={{ fontSize: 11, color: "var(--text-muted)" }}>
            10 min read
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
          Correct a mistake without rewriting history: immutable invoices and credit notes
        </h1>

        <p style={{ fontSize: "14px", lineHeight: 1.6, color: "var(--text-muted)", marginBottom: 32 }}>
          A simple system-design guide to protecting original invoices, adding separate corrections, calculating remaining balances, handling kobo rounding, and stopping two requests from over-crediting.
        </p>

        <Figure
          src="/blog/immutable-ledger-cover.png"
          alt="A locked original invoice stays unchanged while a separate credit note adds a correction; original plus corrections gives the current picture."
          caption="Original + corrections = current picture. The original document is preserved, not edited."
        />

        <Prose>
        <Callout tone="info" title="The idea in one sentence">
          Never secretly rewrite an issued invoice: keep the original fact, add
          a separate correction, and calculate the current picture from both.
        </Callout>

        <P>
          Imagine a teacher marks an answer in pen. To correct it, they do not
          scrub away what was written. They add a note saying what changed and
          why. An invoice that has already been issued works best the same way.
        </P>
        <P>
          This is a practical introduction to an{" "}
          <strong className="text-white">
            immutable invoice + credit-note ledger
          </strong>
          . We will use plain examples, then show the few rules that make the
          design safe. No prior database experience is required.
        </P>

        <Figure
          src="/blog/immutable-ledger-original-credit.png"
          alt="A locked original invoice stays unchanged while a separate credit note adds a correction; original plus corrections gives the current picture."
          caption="Original + corrections = current picture. The original document is preserved, not edited."
        />

        <H2 id="original-correction">
          1. Original document, separate correction
        </H2>
        <P>
          An invoice first exists as a{" "}
          <strong className="text-white">draft</strong>. While it is still a
          draft, you can fix typos and amounts. Once it has been issued or
          locked, changes are not silently written over the original.
        </P>
        <UL>
          <li>
            <strong className="text-white">Original invoice:</strong> what was
            sold, the VAT share, totals, invoice number, customer, issue date,
            and who created it.
          </li>
          <li>
            <strong className="text-white">Credit note:</strong> a separate
            document saying what is being corrected, why, how much, which VAT
            share belongs to it, its own number, and when it was created.
          </li>
          <li>
            <strong className="text-white">Current balance:</strong> a
            calculated view. Original + corrections = current picture. You do
            not need to rewrite the original to know what remains.
          </li>
        </UL>

        <H3>A small shopping example</H3>
        <P>
          You invoice <Code>₦1,000.00</Code> plus <Code>7.5%</Code> VAT. VAT is{" "}
          <Code>₦75.00</Code>, so the invoice total is <Code>₦1,075.00</Code>.
          Later, <Code>₦400.00</Code> plus its VAT share of <Code>₦30.00</Code>{" "}
          is returned.
        </P>
        <P>
          Do <em className="text-white">not</em> change the original invoice
          total from <Code>₦1,075.00</Code> to <Code>₦645.00</Code>. Issue a
          separate credit note for <Code>₦430.00</Code>. The original stays
          intact; the current remaining amount can be calculated as{" "}
          <Code>₦1,075.00 − ₦430.00 = ₦645.00</Code>.
        </P>

        <H2 id="money">
          2. Store money in whole kobo, not floating-point naira
        </H2>
        <P>
          Computers can make surprising mistakes when using ordinary decimal
          numbers in binary. Financial systems usually avoid that by storing the
          smallest unit of money as an integer. In Nigeria, <Code>₦1.00</Code>{" "}
          is <Code>100 kobo</Code>. Fiskana’s invoice and credit-note amounts
          use integer kobo.
        </P>
        <UL>
          <li>
            <Code>subtotal_kobo</Code> = amount before VAT.
          </li>
          <li>
            <Code>vat_kobo</Code> = VAT amount.
          </li>
          <li>
            <Code>total_kobo</Code> = subtotal + VAT.
          </li>
          <li>
            Convert to <Code>₦</Code> only when displaying or accepting input.
          </li>
          <li>
            Use explicit rounding rules. Never compare floating-point payment
            totals for exact equality.
          </li>
        </UL>

        <H3>VAT on partial corrections</H3>
        <P>
          A correction cannot invent a different VAT rate. For a partial credit,
          Fiskana calculates the VAT share proportional to the original invoice.
          A full remaining credit returns exactly the remaining VAT. It checks{" "}
          <strong className="text-white">subtotal and VAT separately</strong>,
          so checking only the total paid is not enough.
        </P>
        <P>
          Explicit rounding matters. Tiny kobo rounding differences can
          accumulate across several corrections. The important invariant is that
          credited + remaining reconciles to original. A “full remaining”
          correction should return any final kobo orphan instead of leaving dust
          behind.
        </P>

        <Figure
          src="/blog/immutable-ledger-worked-example.png"
          alt="Worked example in integer kobo: original subtotal 100000, VAT 7500, total 107500; partial credit subtotal 40000, VAT 3000, total 43000; remaining subtotal 60000, VAT 4500, total 64500."
          caption="The original invoice remains unchanged. A partial correction and remaining balance are separately derived; subtotal and VAT both reconcile."
        />

        <H3>Worked example in kobo</H3>
        <Table
          headers={["", "Original invoice", "Partial credit", "Remaining"]}
          rows={[
            ["Subtotal", "100000 kobo", "40000 kobo", "60000 kobo"],
            ["VAT", "7500 kobo", "3000 kobo", "4500 kobo"],
            ["Total", "107500 kobo", "43000 kobo", "64500 kobo"],
          ]}
        />
        <P>
          Check: <Code>40000 + 60000 = 100000</Code> subtotal kobo;{" "}
          <Code>3000 + 4500 = 7500</Code> VAT kobo;{" "}
          <Code>43000 + 64500 = 107500</Code> total kobo. Nothing needs to
          rewrite the original.
        </P>

        <H2 id="concurrency">3. Two corrections arriving at once</H2>
        <P>
          This is where many simple designs break. Suppose an invoice has{" "}
          <Code>60000 kobo</Code> subtotal remaining. Two requests each try to
          credit <Code>40000 kobo</Code> at the same time. If both first read
          “40000 kobo is still available,” both might insert and over-credit.
        </P>
        <P>
          The rule is not just checking earlier in application code. The final
          check must happen{" "}
          <strong className="text-white">
            inside a transaction, at the moment of insertion
          </strong>
          .
        </P>

        <Figure
          src="/blog/immutable-ledger-concurrency.png"
          alt="Two simultaneous correction requests reach one invoice. A per-invoice row lock orders them; after waiting, the second request rereads credited totals and checks remaining balance before inserting."
          caption="Serialize corrections per invoice. Re-read sums and recheck remaining subtotal + VAT while holding the lock."
        />

        <OL>
          <li>Start a transaction.</li>
          <li>
            Find the invoice for this business and lock that invoice row. In
            PostgreSQL this is <Code>SELECT ... FOR UPDATE</Code>.
          </li>
          <li>
            Other corrections for the{" "}
            <em className="text-white">same invoice</em> wait. Unrelated
            invoices can proceed.
          </li>
          <li>
            Read existing corrections and calculate already-credited subtotal +
            VAT.
          </li>
          <li>
            Check that new subtotal fits remaining subtotal{" "}
            <strong className="text-white">and</strong> new VAT fits remaining
            VAT.
          </li>
          <li>
            Insert the correction. Commit. A waiting request then reads the
            newly committed sums and rechecks.
          </li>
        </OL>

        <Callout
          tone="success"
          title="One request can win; over-crediting cannot"
        >
          Two simultaneous requests cannot both spend the same remaining
          balance. One proceeds; the other sees less room or receives a
          conflict. Which request wins may vary; the invariant may not.
        </Callout>

        <H2 id="invariants">4. The checklist a developer should enforce</H2>
        <UL>
          <li>
            <strong className="text-white">Original immutability:</strong> once
            no longer draft, original amounts, VAT, totals, number, issue date,
            and original lines cannot change.
          </li>
          <li>
            <strong className="text-white">Correction immutability:</strong> no
            update/delete correction. Fix a mistaken correction with a separate
            reversal or new correction according to your accounting policy;
            never quietly rewrite history.
          </li>
          <li>
            <strong className="text-white">No over-credit:</strong>{" "}
            <Code>already_credited + new</Code> cannot exceed original for
            subtotal <em className="text-white">and</em> VAT.
          </li>
          <li>
            <strong className="text-white">No negative amounts:</strong>{" "}
            correction subtotal must be positive; VAT can be zero but cannot be
            negative. Other correction types need separate rules.
          </li>
          <li>
            <strong className="text-white">Reconciliation:</strong>{" "}
            <Code>credited + remaining = original</Code> for subtotal and VAT;{" "}
            <Code>subtotal + VAT = total</Code>.
          </li>
          <li>
            <strong className="text-white">Correct rate:</strong> partial
            corrections use the original VAT share; no invented rate.
          </li>
          <li>
            <strong className="text-white">Reason + audit:</strong> require a
            reason and record actor, timestamp, original document, correction
            number, and source action.
          </li>
          <li>
            <strong className="text-white">Correct date:</strong> correction
            cannot predate the original invoice; use explicit date/timezone
            rules.
          </li>
          <li>
            <strong className="text-white">Tenant safety:</strong> every query
            and constraint is scoped by <Code>business_id</Code>; one customer
            cannot correct another customer’s invoice.
          </li>
          <li>
            <strong className="text-white">Condition + status:</strong> only
            eligible issued invoices can receive corrections; drafts should
            normally be edited instead.
          </li>
        </UL>

        <H2 id="retries">5. A safe retry needs an idempotency key</H2>
        <P>
          Balance checks stop <em className="text-white">over-crediting</em>,
          but they do not recognize a duplicate retry. Suppose request A commits
          a <Code>40000 kobo</Code> correction, but the network response is
          lost. The client retries. Enough balance remains, so a second{" "}
          <Code>40000 kobo</Code> correction could accidentally be inserted.
        </P>
        <P>
          A hardened API accepts a unique <Code>request_id</Code> or{" "}
          <Code>Idempotency-Key</Code>. Store it with a hash of the request. On
          replay: same key + same payload returns the original result; same key
          + different payload is rejected; concurrent duplicates produce only
          one insertion. Cumulative balance checks alone are not duplicate retry
          protection.
        </P>
        <Callout tone="warn" title="Current Fiskana boundary, verified in code">
          Fiskana enforces locked-invoice checks at its invoice handlers,
          returns <Code>invoice_immutable</Code> for edits/deletes after
          locking, registers no credit-note update/delete route, and rechecks
          correction balance inside a <Code>FOR UPDATE</Code> transaction. Its
          credit-note repository uses per-business per-year numbers with a
          uniqueness constraint. I did not find database triggers enforcing
          invoice immutability or credit-note append-only behaviour, and no
          credit-note idempotency key. Those are stronger hardening options, not
          claims about current behaviour.
        </Callout>

        <H2 id="numbers">
          6. Numbering, database checks, and per-line corrections
        </H2>
        <P>
          Numbers such as <Code>CN-2026-0001</Code> need a policy. Fiskana
          derives per-business per-year credit-note numbers and relies on{" "}
          <Code>UNIQUE (business_id, credit_note_number)</Code>. A{" "}
          <Code>MAX + 1</Code> query plus uniqueness prevents duplicates, but
          concurrent attempts can fail instead of retrying. Formal gapless
          numbering needs a transactionally locked counter or database sequence
          policy; “no duplicates” and “no gaps” are different requirements.
        </P>
        <P>
          Database-level checks complement application checks: positive
          correction amounts, <Code>total = subtotal + VAT</Code>, composite
          business + invoice references, and append-only triggers. But apply a
          narrowly scoped immutability trigger; blindly blocking every invoice
          update can break legitimate lifecycle or compliance writes.
        </P>
        <P>
          Fiskana’s current partial correction is invoice-level proportional
          VAT, not per-line restoration. If you need “return this specific
          item,” add <Code>original_line_id</Code>, corrected quantity/amount,
          per-line VAT share, and cumulative checks per original line. Never
          infer which line was returned from a total amount alone.
        </P>

        <H2 id="minimal-schema">Minimal shape</H2>
        <Table
          headers={["Table / concept", "Keep", "Rule"]}
          rows={[
            [
              "invoices",
              "id, business_id, original amounts, VAT, number, issue date, status",
              "No rewriting immutable fields after locking",
            ],
            [
              "credit_notes",
              "id, business_id, invoice_id, number, reason, subtotal_kobo, vat_kobo, total_kobo, issue_date, created_by",
              "Append only; no silent update/delete",
            ],
            [
              "correction totals",
              "sum(credit_notes.subtotal_kobo), sum(credit_notes.vat_kobo)",
              "Check sums inside locked transaction",
            ],
            [
              "request_keys",
              "business_id, idempotency_key, payload_hash, result_id",
              "Replay safe retries",
            ],
          ]}
        />

        <H2 id="simple-rules">Simple version for any developer</H2>
        <OL>
          <li>
            <strong className="text-white">Integer money.</strong> Store
            kobo/cents, not floats.
          </li>
          <li>
            <strong className="text-white">Original stays.</strong> Do not
            rewrite issued history.
          </li>
          <li>
            <strong className="text-white">Correction is a new fact.</strong>{" "}
            Add it; do not erase the old fact.
          </li>
          <li>
            <strong className="text-white">Derive current totals.</strong>{" "}
            Original + corrections = current; original − credits = remaining.
          </li>
          <li>
            <strong className="text-white">Check two sides.</strong> Subtotal
            and VAT, not only total.
          </li>
          <li>
            <strong className="text-white">Lock one record.</strong> Serialize
            corrections per invoice.
          </li>
          <li>
            <strong className="text-white">Recheck inside.</strong> Final
            balance check happens inside the transaction.
          </li>
          <li>
            <strong className="text-white">Make retries safe.</strong> Add an
            idempotency key.
          </li>
          <li>
            <strong className="text-white">Prove invariants.</strong> Test
            concurrency, rounding, full/partial corrections, retries, tenant
            isolation, and full reconciliation.
          </li>
        </OL>

        <P>
          Fiskana’s credit-note implementation is a concrete reference:{" "}
          <Code>apps/api/internal/domain/creditnote/entity.go</Code>,{" "}
          <Code>apps/api/internal/service/credit_note_service.go</Code>, and{" "}
          <Code>apps/api/internal/repository/postgres/credit_note_repo.go</Code>
          . The service checks invoice eligibility, reason, dates, remaining
          subtotal + VAT, proportional VAT, and numbering; the repository locks
          the invoice and rechecks sums before inserting.
        </P>
        <P>
          I ran Fiskana’s targeted <Code>CreditNote</Code> tests with{" "}
          <Code>
            go test ./internal/service -run &apos;CreditNote&apos; -count=1
          </Code>
          ; they passed. This blog’s hardening suggestions are clearly separate
          from verified current behaviour.
        </P>
        </Prose>

        <p style={{ marginTop: 32, fontWeight: 600, color: "var(--text)" }}>
          — HalxDocs ·{" "}
          <a href="https://www.halxdocs.com" style={{ color: "var(--text)", textDecoration: "underline", textUnderlineOffset: 3 }}>
            halxdocs.com
          </a>
        </p>

        <LikeButton slug="/blog/immutable-invoices-credit-note-correction-ledger" />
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

function P({ children }) {
  return <p>{children}</p>;
}

function H2({ id, children }) {
  return <h2 id={id}>{children}</h2>;
}

function H3({ children }) {
  return <h3>{children}</h3>;
}

function Code({ children }) {
  return <code>{children}</code>;
}

function UL({ children }) {
  return <ul className="immutable-list">{children}</ul>;
}

function OL({ children }) {
  return <ol className="immutable-list immutable-ordered">{children}</ol>;
}

function Callout({ tone = "info", title, children }) {
  return (
    <div className={`immutable-callout ${tone}`}>
      {title && <strong className="immutable-callout-title">{title}</strong>}
      <div className="immutable-callout-body">{children}</div>
    </div>
  );
}

function Figure({ src, alt, caption }) {
  return (
    <figure className="immutable-figure">
      <img src={src} alt={alt} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Table({ headers, rows }) {
  return (
    <div className="article-table-wrap">
      <table className="article-table">
        <thead>
          <tr>
            {headers.map((head) => (
              <th key={head}>{head}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("|")}>
              {row.map((cell, index) => (
                <td key={`${row.join("|")}-${index}`}>{cell}</td>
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
      className="prose-content immutable-post"
    >
      {children}
      <style>{`
        .immutable-post p { margin-bottom: 1.4em; }
        .immutable-post h2 { font-size: 15px; font-weight: 600; letter-spacing: -0.01em; color: var(--text); margin: 36px 0 14px; padding-top: 18px; border-top: 1px solid var(--border); }
        .immutable-post h3 { font-size: 13.5px; font-weight: 600; color: var(--text); margin: 26px 0 10px; }
        .immutable-post strong, .immutable-post em.text-white { color: var(--text); }
        .immutable-post code { font-family: var(--font-mono); font-size: 0.88em; color: var(--text); background: rgba(127, 127, 127, 0.12); padding: 1px 5px; border-radius: 4px; }
      `}</style>
    </div>
  );
}
