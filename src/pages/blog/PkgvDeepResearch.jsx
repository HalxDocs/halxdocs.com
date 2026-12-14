import { Link } from "react-router-dom";
import LikeButton from "../../components/LikeButton";

export default function PkgvDeepResearch() {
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
            Security
          </span>
          <span style={{ width: 12, height: 1, background: "var(--border)", display: "block" }} />
          <span className="font-mono" style={{ fontSize: 11, color: "var(--text-muted)" }}>
            December 2026
          </span>
          <span style={{ width: 12, height: 1, background: "var(--border)", display: "block" }} />
          <span className="font-mono" style={{ fontSize: 11, color: "var(--text-muted)" }}>
            11 min read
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
          Delete is a lie: pkgV deep research, git history, and scanning from your phone
        </h1>

        <p style={{ fontSize: "14px", lineHeight: 1.6, color: "var(--text-muted)", marginBottom: 40 }}>
          That secret you removed from your code? Git history still remembers it. That
          package you installed last week? It may have run code during installation,
          before you ever looked at it. And that AI assistant on your machine has shell
          access. pkgV is one Go binary that checks all of it — and now it does deep
          research: decoding hidden payloads, catching disguised files, and hunting
          patterns that were never meant to be found.
        </p>

        <Prose>
          <Callout tone="info" title="The idea in one sentence">
            Read everything first, run nothing: pkgV only reads files and reports what
            looks dangerous, so the decision to execute stays yours and happens after
            you have seen the evidence.
          </Callout>

          <P>
            I built <strong className="text-white">pkgV</strong> after a compromise
            scare on my own GitHub account forced me to scan every repo I owned. The
            gap that bothered me most: the dangerous moment is not when you review a
            file. It is when something else — an <Code>npm install</Code>, a{" "}
            <Code>postinstall</Code> script, an MCP server launched by your editor —
            runs code on your behalf before you get to review it. pkgV closes that gap
            with one command, and it never executes project code to do it.
          </P>
          <P>
            The earlier post,{" "}
            <Link to="/blog/scan-before-you-run-pkgv">Scan before you run</Link>, covers
            the core engine: 136 declarative YAML rules, six scanners, structured
            lockfile checks, and baselines. This post is about everything added since:
            the deep-research layer and running pkgV from your phone.
          </P>

          <H2 id="what">1. What pkgV is</H2>
          <P>
            pkgV is a read-only supply-chain and host-compromise scanner in Go, shipped
            as a single static binary (plus a multi-arch Docker image). Point it at a
            project, a home directory, or the whole machine:
          </P>
          <CodeBlock>{`pkgv scan .                    # a project: code, deps, AI-tool configs
pkgv scan --entire-computer    # the whole machine: / with every scanner
pkgv scan --scanners history . # every blob ever committed, even deleted files
pkgv scan --deep .             # + statistical deep-research checks`}</CodeBlock>
          <P>
            Six scanners run into one report: <Code>repo</Code> (every language, plus
            binaries and archives), <Code>npm</Code>, <Code>deps</Code> (pip, Go, Cargo,
            Composer, NuGet, and more), <Code>tools</Code> (MCP servers and editor/AI
            configs), <Code>system</Code> (shell, SSH, cron, systemd, PATH, processes),
            and <Code>history</Code> (git archaeology). Every finding carries a
            fingerprint, a 0–100 risk score, and capability labels — code-execution,
            persistence, credential-access — so triage is a decision, not a pile of
            severities. Outputs: table, JSON, JSONL, SARIF, Markdown, CSV, and a
            CycloneDX SBOM.
          </P>

          <H2 id="deep-decode">2. Deep research I: decoding what hides</H2>
          <P>
            The most dangerous code is the code designed not to be seen. After the first
            rule pass, pkgV extracts embedded payloads, decodes them in memory, and
            re-scans the result — depth two at most, under virtual paths like{" "}
            <Code>file!decoded:b64</Code>:
          </P>
          <UL>
            <li><strong className="text-white">Base64 and hex blobs</strong> — decoded and rescanned, so a <Code>curl … | bash</Code> hiding inside base64 becomes a finding on the decoded layer.</li>
            <li><strong className="text-white">Single-byte XOR and Caesar/ROT13</strong> — gated on suspicious context words (decode, obfuscate, payload, shellcode), then every key/shift is tried on a sample and accepted only if marker words appear.</li>
            <li><strong className="text-white">Numeric char-code arrays</strong> — <Code>[99, 117, 114, 108, …]</Code> decoded back to text and rescanned.</li>
            <li><strong className="text-white">Reversed tokens</strong> — <Code>hsab//ptth</Code> flips to <Code>http//bash</Code> and gets matched.</li>
          </UL>
          <P>
            The caps are deliberate and documented: candidate count, 1 MiB per payload,
            depth two. Multi-layer or custom encodings can still evade it — pkgV says
            so instead of implying otherwise.
          </P>

          <H2 id="anomaly">3. Deep research II: things that are not meant to be there</H2>
          <P>
            A second engine looks for structural anomalies — files whose name, content,
            or statistics contradict what they claim to be. Filename and magic checks
            always run; the statistical checks are opt-in with <Code>--deep</Code>:
          </P>
          <Table
            headers={["Always on", "With --deep"]}
            rows={[
              ["Double extensions (invoice.pdf.exe)", "Hidden zero-width / bidi Unicode covert channels"],
              ["System-process look-alikes (scvhost.exe ≈ svchost)", "Mixed-script homoglyph identifiers (Cyrillic/Greek inside Latin words)"],
              ["Binary content in text-named files (ELF in notes.txt)", "Oversized lines — the packed-payload shape"],
              ["Scripts in .txt/.md clothing (shebang in a text file)", "Bare IP:port endpoints; hardcoded crypto wallet addresses"],
              ["Executable bit on data/text files", "Mass trailing whitespace (covert channel shape)"],
            ]}
          />
          <P>
            From a live demo run — a disguised executable and a markdown file carrying
            invisible control characters:
          </P>
          <CodeBlock>{`HIGH  anomaly/double-extension  demo/invoice.pdf.exe  Filename invoice.pdf.exe looks like a document but ends in an executable extension — a classic disguise.
HIGH  anomaly/hidden-unicode    demo/readme.md:1      4 invisible control characters (zero-width/bidi) — a covert payload channel.

Findings: 2 high`}</CodeBlock>
          <P>
            The hidden-Unicode check deserves a sentence of its own. Bidirectional
            override characters can make text *display* one way while an agent or a
            compiler reads another; zero-width characters can carry a second message
            inside the first. Four invisible characters in a readme is not style
            noise — it is a covert channel, and pkgV counts them.
          </P>

          <H2 id="dormant">4. Deep research III: code that sleeps</H2>
          <P>
            Some payloads are polite: they wait. The research rule pack (8 rules, 144
            total now) targets dormant shapes in source:
          </P>
          <UL>
            <li><strong className="text-white">Environment-gated execution</strong> — a <Code>getenv</Code>/<Code>process.env</Code> check plus an exec sink in the same file: payloads that only fire when a specific variable is set.</li>
            <li><strong className="text-white">Time-gated execution</strong> — a date/time read plus an exec sink: the classic time-bomb shape.</li>
            <li><strong className="text-white">Anti-analysis checks</strong> — debugger detection (<Code>IsDebuggerPresent</Code>, <Code>ptrace</Code>), VM and sandbox fingerprinting strings in code.</li>
            <li><strong className="text-white">Persistence installers in source</strong> — Run keys, <Code>CreateService</Code>, <Code>schtasks /create</Code>, <Code>launchctl load</Code> written in application code.</li>
            <li><strong className="text-white">DNS-exfiltration shapes</strong> — long random subdomains stacked in front of a domain, the classic data-smuggling pattern.</li>
          </UL>
          <P>
            None of these prove malice on their own — feature flags, licence checks,
            and test harnesses legitimately use some of them. Depth means *surfacing*
            them with evidence, so a human decides.
          </P>

          <H2 id="history">5. Deleted is not gone</H2>
          <P>
            <Code>pkgv scan --scanners history .</Code> walks every blob in git history
            with read-only plumbing (<Code>rev-list</Code>/<Code>cat-file</Code>) and
            attributes findings as <Code>path@blob-sha</Code>. The deep pass adds two
            structural signals on top of content rules: executable binaries committed
            to history, and oversized blobs above 1 MiB. On this project’s own history
            it scanned 1,358 blobs in about three seconds and found the deliberately
            evil fixtures from earlier commits — attributed to the exact commit that
            introduced them.
          </P>
          <Callout tone="warn" title="Rotate, then clean">
            If a history scan flags a real credential at any commit, deleting the file
            changes nothing. Rotate the credential first, then clean the history if
            you must. Treat history findings as a rotation list, not a verdict.
          </Callout>

          <H2 id="phones">6. pkgV on your phone</H2>
          <P>
            Scanners you have to remember to run on a laptop get run rarely. So pkgV
            now meets you on the device that is always with you — two ways, both real:
          </P>
          <UL>
            <li>
              <strong className="text-white">Android, natively.</strong> Release builds
              include <Code>pkgv-android-arm64</Code> (a proper Android PIE executable).
              In Termux: download, <Code>chmod +x</Code>, move it onto your path, and
              run the same scans — demo folder, project tree, or shared storage after{" "}
              <Code>termux-setup-storage</Code>. Core scanners run fully; host-level
              checks are limited by the Android sandbox, honestly.
            </li>
            <li>
              <strong className="text-white">iPhone, HarmonyOS, and any browser.</strong>{" "}
              iOS forbids arbitrary binaries, and HarmonyOS has no supported way to run
              a standalone native CLI binary today — so the scanner was compiled to
              WebAssembly instead. The{" "}
              <a href="https://halxdocs.github.io/pkgV/" target="_blank" rel="noreferrer">
                browser scanner
              </a>{" "}
              uses the same rule engine with an optional deep-research toggle, one
              chooser for files or folders, and a mobile-responsive UI built on htmx.
              Files are read and checked locally in the page; nothing is uploaded.
            </li>
          </UL>
          <P>
            I tested this the way you would: served the page, selected files, and
            watched it flag a <Code>curl … | bash</Code> payload in-browser — and
            separately, toggled deep mode to confirm hidden Unicode appears only with
            deep research on. Same engine, same rules, pocket-sized surface.
          </P>

          <H2 id="machine">7. Your machine is also a scan target</H2>
          <P>
            <Code>pkgv scan --entire-computer</Code> sweeps <Code>/</Code> with every
            scanner: shell startup files, SSH keys, cron, systemd and launchd
            persistence, git config traps, <Code>LD_PRELOAD</Code>, unsafe{" "}
            <Code>PATH</Code> entries, and processes running deleted binaries. On dpkg
            systems, binaries whose MD5 still matches the package database are trusted
            and skipped — systemd legitimately touches{" "}
            <Code>/etc/shadow</Code>, and the trust check keeps that from becoming a
            false alarm on every run. A tampered binary does not match, and that
            mismatch is itself a finding.
          </P>

          <H2 id="act">8. After the finding: graph, quarantine, detonate</H2>
          <UL>
            <li>
              <strong className="text-white">Blast radius.</strong>{" "}
              <Code>pkgv graph --blast lodash .</Code> builds the dependency graph from
              npm/Cargo/Composer lockfiles and lists everything that transitively
              depends on a suspect package, with cycle detection.
            </li>
            <li>
              <strong className="text-white">Quarantine.</strong>{" "}
              <Code>pkgv quarantine ./suspect.sh</Code> moves a file into a
              hash-verified vault with a provenance manifest; restore re-checks the
              SHA-256 before putting bytes back. System paths are refused without an
              explicit override.
            </li>
            <li>
              <strong className="text-white">Detonate.</strong> When reading is not
              enough, <Code>pkgv detonate -- npm install</Code> runs the command in a
              bubblewrap sandbox (macOS via <Code>sandbox-exec</Code>, Windows via
              WSL2 + bubblewrap) — network off by default, syscalls traced — then diffs
              the tree and scans whatever was dropped. <Code>pkgv doctor</Code> reports
              sandbox tooling, and <Code>--install-bwrap</Code> installs it via your
              distro package manager when missing.
            </li>
            <li>
              <strong className="text-white">Stay current.</strong>{" "}
              <Code>pkgv watch --cache .</Code> re-scans only changed files and alerts
              on new fingerprints; <Code>--check-osv</Code> attaches known advisories
              to the manifest that declared a vulnerable version (opt-in: it sends
              names and versions to osv.dev).
            </li>
          </UL>

          <H2 id="install">9. Install it without cloning anything</H2>
          <CodeBlock>{`# Prebuilt binary (Linux/macOS, no Go required):
curl -fsSL https://raw.githubusercontent.com/HalxDocs/pkgV/main/scripts/install-binary.sh -o /tmp/install-pkgv.sh && sh /tmp/install-pkgv.sh

# Go (any OS with Go 1.26+):
go install github.com/HalxDocs/pkgV/cmd/pkgv@latest

# Docker (multi-arch image on GHCR):
docker run --rm -v "$PWD:/work" ghcr.io/halxdocs/pkgv:v1.0.3 scan /work`}</CodeBlock>
          <P>
            Releases carry linux/darwin/windows amd64+arm64 builds, the Android ARM64
            binary, and the WebAssembly bundle. Rules are plain YAML — bring your own,
            override built-ins by ID, and validate with{" "}
            <Code>pkgv rules validate</Code>.
          </P>

          <H2 id="verified">10. What I verified by running it</H2>
          <UL>
            <li>Full test suite green (25+ packages), <Code>go vet</Code> clean, dogfood self-scan exits 0 at the critical gate.</li>
            <li>Deep demo: double-extension disguise and hidden-Unicode channel flagged with <Code>--deep</Code>; normal scan produces only the always-on checks.</li>
            <li>History scanner on this repo: 1,358 historical blobs in ~3s, fixtures attributed by commit.</li>
            <li>Android: ARM64 PIE cross-compile verified (<Code>/system/bin/linker64</Code> interpreter); browser build executed in a real JS runtime — deep on/off behaviour confirmed.</li>
            <li>Live site serving the browser scanner with the fixed mobile picker (one chooser, deep toggle on by default).</li>
          </UL>

          <H2 id="limits">11. Where pkgV stops</H2>
          <UL>
            <li><strong className="text-white">Pattern-based.</strong> Heavily obfuscated, encrypted, or novel payloads evade rules; legitimate security tooling and tests false-positive. Baselines and ignore rules exist for that.</li>
            <li><strong className="text-white">Bounded decoding.</strong> Depth-2 rescan with size caps; packed binaries with no readable strings can evade strings/entropy analysis.</li>
            <li><strong className="text-white">Phone boundaries are real.</strong> iOS and HarmonyOS cannot run native binaries — the browser build is the supported path there, and it is text-rules plus deep checks, not binary/system scanning. Android native runs are sandbox-limited.</li>
            <li><strong className="text-white">Not antivirus, not an EDR.</strong> A finding means “review this”, with evidence attached — never “you are compromised”, and never “you are safe”.</li>
          </UL>

          <P>
            pkgV is MIT-licensed and built in Go as a single static binary:{" "}
            <a href="https://github.com/HalxDocs/pkgV" target="_blank" rel="noreferrer">
              github.com/HalxDocs/pkgV
            </a>{" "}
            — the full documentation (CLI reference, architecture, scanner guides,
            roadmap) is in the repo, the earlier{" "}
            <Link to="/blog/scan-before-you-run-pkgv">“Scan before you run” post</Link>{" "}
            covers the core engine in depth, and the{" "}
            <Link to="/work/pkgv">pkgV case study</Link> covers the design trade-offs.
          </P>
          <P>
            Run the deep scan on something you own. If it finds a file you don’t
            recognise — deleted, disguised, encoded, or sleeping — that is precisely
            the moment this tool was built for.
          </P>
        </Prose>

        <p style={{ marginTop: 32, fontWeight: 600, color: "var(--text)" }}>
          — HalxDocs ·{" "}
          <a href="https://www.halxdocs.com" style={{ color: "var(--text)", textDecoration: "underline", textUnderlineOffset: 3 }}>
            halxdocs.com
          </a>
        </p>

        <LikeButton slug="/blog/pkgv-deep-research-phones" />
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

function Code({ children }) {
  return <code>{children}</code>;
}

function CodeBlock({ children }) {
  return <pre className="pkgv-codeblock">{children}</pre>;
}

function UL({ children }) {
  return <ul className="immutable-list">{children}</ul>;
}

function Callout({ tone = "info", title, children }) {
  return (
    <div className={`immutable-callout ${tone}`}>
      {title && <strong className="immutable-callout-title">{title}</strong>}
      <div className="immutable-callout-body">{children}</div>
    </div>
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
      className="prose-content pkgv-post"
    >
      {children}
      <style>{`
        .pkgv-post p { margin-bottom: 1.4em; }
        .pkgv-post h2 { font-size: 15px; font-weight: 600; letter-spacing: -0.01em; color: var(--text); margin: 36px 0 14px; padding-top: 18px; border-top: 1px solid var(--border); }
        .pkgv-post strong, .pkgv-post em.text-white { color: var(--text); }
        .pkgv-post code { font-family: var(--font-mono); font-size: 0.88em; color: var(--text); background: rgba(127, 127, 127, 0.12); padding: 1px 5px; border-radius: 4px; }
        .pkgv-post .pkgv-codeblock { font-family: var(--font-mono); font-size: 12px; line-height: 1.65; color: var(--text); background: rgba(127, 127, 127, 0.08); border: 1px solid var(--border); border-radius: 8px; padding: 14px 16px; margin: 0 0 1.4em; overflow-x: auto; white-space: pre; }
        .pkgv-post .pkgv-codeblock code { background: none; padding: 0; font-size: inherit; }
        .pkgv-post a { color: var(--text); text-decoration: underline; text-underline-offset: 3px; }
      `}</style>
    </div>
  );
}
