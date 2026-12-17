// Long-form engineering case studies. Each entry drives /work and /work/:slug.
// Kept deliberately plain: what was wrong, what I chose, what broke.

export const caseStudies = [
  {
    slug: "reqit",
    name: "reqit",
    kicker: "One request engine, six front doors",
    category: "Developer tools",
    year: "2025 — ongoing",
    status: "Shipping · v2.6",
    live: "https://reqit.dev",
    github: "https://github.com/HalxDocs/reqit",
    summary:
      "An API client that doesn't ask you to sign in. Collections live in Git, requests run through a Go engine, and every phase of a request gets timed.",
    role: "Solo engineer. Product, engine, desktop, CLI, releases.",
    duration: "Ongoing",
    stack: ["Go", "Wails", "TypeScript", "SQLite", "Git"],
    metrics: [
      { value: "900+", label: "downloads" },
      { value: "6", label: "surfaces on one engine" },
      { value: "2.6", label: "current release" },
    ],
    problem: [
      "I built reqit because I got tired of opening an API client and being asked to sign in before I could send a GET request. Somewhere along the way, collections became someone else's cloud data. Your work sat in their format, synced when their service felt like it, and collaboration was a paid feature.",
      "I wanted files. Plain files I could put in a Git repo, review in a pull request, and still read if the app disappeared. I also wanted one engine I could call from the desktop app, the terminal, CI, or an agent, because I was not going to maintain six versions of \"send a request\".",
    ],
    constraints: [
      "Six surfaces, one engine: desktop app, CLI, CI runner, scheduler, load tester, MCP server. No surface gets its own retry logic.",
      "No network calls unless I actually hit Send. No telemetry, no background sync, no sign-in wall.",
      "One binary per platform. If it needs a runtime installed first, it isn't the tool I want.",
      "Secrets cannot end up in exports, logs, or receipts.",
    ],
    architecture: {
      caption:
        "The surfaces are thin. Most of the work happens in the engine and in the files.",
      layers: [
        {
          label: "Surfaces",
          nodes: ["Desktop", "CLI", "CI runner", "Scheduler", "Load tester", "MCP server"],
        },
        {
          label: "Core",
          nodes: ["Request engine", "Auth", "Streaming", "Scripts", "Contract checks", "httptrace"],
        },
        {
          label: "State",
          nodes: ["Git collections", "Environments", "Secret refs", "Run receipts"],
        },
        {
          label: "Edges",
          nodes: ["HTTP / HTTPS", "Git", "OS keychain"],
        },
      ],
      note:
        "The desktop app is a view over the engine. When the CLI and the app disagree, I treat it as an engine bug, not a UI bug.",
    },
    decisions: [
      {
        title: "One engine, six front doors",
        body:
          "Every surface calls the same Go package. The desktop app doesn't have a secret second implementation of redirects or auth. Adding the load tester took an adapter, not a rewrite.",
        tradeoff:
          "The engine API has to stay boring and stable. I can't sneak a desktop-only feature into the core without making it work for the CLI too.",
      },
      {
        title: "A collection is just a folder",
        body:
          "Collections are files with a layout I can explain in one screen. Git handles history, branching, and review. I don't need a sync server to tell me what changed.",
        tradeoff:
          "Merging two edited collections is still a pain. Git gives me a conflict, not a friendly merge dialog, and I haven't really solved that.",
      },
      {
        title: "Time the phases, not the request",
        body:
          "I use httptrace to record DNS, connect, TLS, first byte, and body. \"1.4 seconds\" never told me anything useful. \"TLS took 900ms\" tells me where to look.",
        tradeoff:
          "More code, and some of the numbers look odd on reused connections. I'd rather show a slightly messy truth than a clean lie.",
      },
      {
        title: "A receipt for every run",
        body:
          "Every execution writes a redacted, hash-chained, signed receipt. I added it because \"it worked on my machine\" is not a debugging strategy. The receipt records what was sent, what came back, and what the engine saw.",
        tradeoff:
          "Canonical serialization is fiddly. Redaction has to happen before hashing or the chain breaks. And a signature only proves the record wasn't changed. It doesn't prove the server told the truth. I try to say that clearly.",
      },
      {
        title: "Make the network boundary visible",
        body:
          "Nothing leaves the machine unless I run a request. Updates and sync are opt-in. Local-first is behavior, not a slogan.",
        tradeoff:
          "No magic collaboration. Sharing means an export or a Git remote. Less convenient, easier to reason about.",
      },
    ],
    challenges: [
      {
        title: "Streaming, timing, and cancel at the same time",
        problem:
          "A response can stream while timings are still being written, and the user can cancel halfway. My first version leaked connections and occasionally reported timings for a request that never finished.",
        solution:
          "I moved to one lifecycle with typed events. Cancel closes the transport and marks the receipt incomplete. A half-finished run should look half-finished.",
      },
      {
        title: "Redaction versus verification",
        problem:
          "I need to hide tokens and passwords, but verification needs stable bytes. Redact after hashing and the chain breaks. Redact badly and the receipt leaks the secret it was supposed to protect.",
        solution:
          "Redact first, then canonicalize and hash. The rules are explicit and tested, and each receipt records that redaction happened.",
      },
      {
        title: "The app and the CLI drifting apart",
        problem:
          "They started disagreeing about redirects and timeouts. Users don't care which adapter is wrong.",
        solution:
          "The CLI is the reference. Shared fixtures run through every surface. If they disagree, I fix the engine.",
      },
    ],
    outcome: [
      "reqit is what I use every day. It has 900+ downloads and a 2.6 release with signed receipts and an MCP server. Adding the scheduler and load tester didn't require a second request engine, which was the whole bet.",
      "Not everything is finished. The sync story is still a design sketch, and I'm not sure it can stay local-first without becoming the thing I disliked. That's the next hard question.",
    ],
    next: [
      "Work out whether sync can exist without turning reqit into an account.",
      "Compare two receipts properly: what changed, not just pass or fail.",
      "Find a plugin boundary narrow enough that I can still trust the engine.",
    ],
    related: [
      { label: "One Engine, Many Doors", to: "/blog/one-engine-many-doors" },
      { label: "Every API Request Now Leaves a Signed Receipt", to: "/blog/signed-run-receipts" },
      { label: "Detecting Poisoned MCP Tool Descriptions", to: "/blog/agent-lens-poisoned-mcp-tools" },
    ],
  },
  {
    slug: "pkgv",
    name: "pkgV",
    kicker: "Scan first. Run nothing.",
    category: "Security tooling",
    year: "2026",
    status: "Shipping · v1.0.1",
    live: null,
    github: "https://github.com/HalxDocs/pkgV",
    summary:
      "A read-only scanner in Go for repos, npm projects, AI tool configs and your whole machine. It flags leaked secrets, curl|bash payloads, typosquatted packages and suspicious MCP servers — without executing any of it.",
    role: "Solo engineer. Scanners, rule engine, CLI, binary and archive inspection, releases.",
    duration: "2026",
    stack: ["Go", "Cobra", "YAML rules", "SARIF", "CycloneDX", "bubblewrap"],
    metrics: [
      { value: "136", label: "built-in rules" },
      { value: "6", label: "scanners" },
      { value: "40+", label: "languages recognised" },
    ],
    problem: [
      "After a compromise scare on my own GitHub account, I stopped trusting the gap between reading code and running it. npm install executes postinstall scripts before you have read them. A deleted secret still lives in git history. An MCP server config can hand an AI agent shell access and a permission flag nobody reviewed. None of that shows up when you skim a README.",
      "pkgV exists for that gap. Point it at a repo, a home directory, or the whole machine and it reports what is suspicious without running any of it. The scanner only reads files; the one exception is detonate, an explicitly invoked sandbox that runs a command inside bubblewrap with the network off.",
    ],
    constraints: [
      "Read-only by default. No install scripts, no MCP servers, no project code executed.",
      "Rules are data (YAML regex/glob), never executable code. A user rule can override a built-in by ID.",
      "Secrets are redacted in output unless --show-secrets is passed. Reports and quarantine vaults are written 0600.",
      "Bounded work everywhere: file-size caps, archive entry/nesting limits, parallel workers, Ctrl+C cancellation.",
      "CI-usable: exit 0/1/2, --fail-on thresholds, SARIF and CycloneDX output, baselines for new-findings-only gates.",
    ],
    architecture: {
      caption:
        "Six scanners feed one report. Rules are matched by a keyword prefilter, findings are fingerprinted, then filtered, scored and written in the chosen format.",
      layers: [
        {
          label: "Scanners",
          nodes: ["repo", "npm", "deps", "tools", "history", "system"],
        },
        {
          label: "Engine",
          nodes: ["136 YAML rules", "Aho-Corasick prefilter", "Entropy gates", "Decode-and-rescan"],
        },
        {
          label: "Parsers",
          nodes: ["Lockfile reconciliation", "MCP/IDE config", "Binary magic + strings", "In-memory archives"],
        },
        {
          label: "Report",
          nodes: ["Fingerprints", "Risk score + capabilities", "SARIF / CycloneDX / JSON", "Baseline filter"],
        },
      ],
      note:
        "Scan pipeline: roots → config (file < env < flags) → rules → scanners → optional OSV lookup → dedup and severity floor → baseline filter → finalize → output. A finding means review this, not you are compromised.",
    },
    decisions: [
      {
        title: "Rules as data, not code",
        body:
          "Detection is declarative YAML: regex, literal, or path rules with keywords, entropy and length gates. The engine gates each file through an Aho-Corasick keyword automaton, so most rules cost almost nothing on files they cannot match.",
        tradeoff:
          "Pattern matching misses heavily obfuscated or novel attacks, and legitimate security tooling false-positives. I would rather have a reviewable rule corpus than a black box.",
      },
      {
        title: "Parse structure where regex lies",
        body:
          "npm lifecycle scripts, lockfile drift, typosquats (lndash vs lodash), MCP configs with npx -y or --dangerously-skip-permissions, and prompt injection in AGENTS.md files are parsed, not grepped. Binaries get magic bytes, strings, entropy and capability combinations; archives are inspected in memory, never extracted to disk.",
        tradeoff:
          "More code per ecosystem, and the typosquat list is a small built-in set with edit-distance checks, not a live registry database.",
      },
      {
        title: "History is a scan target",
        body:
          "The history scanner walks every git blob via rev-list/cat-file and attributes findings as path@commit. Deleting a leaked key from HEAD does nothing for the commit that still contains it, and the report says so plainly.",
        tradeoff:
          "Entropy rules flag go.sum hashes as secret candidates. In my own repo the history scan reports the malicious test fixtures on purpose. Noise is the price of remembering.",
      },
      {
        title: "Decode, then rescan",
        body:
          "Long base64/hex blobs and single-byte-XOR text in suspicious contexts are decoded in memory and re-scanned, depth 2 maximum, under virtual paths like file!decoded:b64. A curl|bash payload hiding in base64 surfaces as a finding instead of a shrug.",
        tradeoff:
          "Multi-layer or custom encodings still evade it. The depth cap is explicit so nobody mistakes bounded decoding for sandbox analysis.",
      },
      {
        title: "Detonate is opt-in and contained",
        body:
          "pkgv detonate copies a tree, runs your command in bubblewrap (PID namespace, network off by default, strace capture), then diffs the tree and rule-scans everything dropped. pkgv quarantine moves files into a hash-verified vault and refuses system paths without --force-system.",
        tradeoff:
          "Contained code can still read the host view inside the sandbox, and dropped files stay hostile. Detonate is a lens, not a safety guarantee.",
      },
    ],
    challenges: [
      {
        title: "The scanner flags itself",
        problem:
          "pkgV's own repo contains the danger strings it detects: rule YAML, scanner source, and deliberately evil test fixtures. A naive self-scan is all criticals.",
        solution:
          "A dogfood .pkgv.yaml ignores detector sources, fixtures, tests, docs and go.sum, with a comment saying exactly why. CI runs the same scan with a critical gate, and fixture smoke tests run from /tmp so the repo config cannot filter them.",
      },
      {
        title: "11 findings in my own CI",
        problem:
          "Dogfooding flagged every GitHub Action in my workflows as unpinned (actions/checkout@v4 instead of a SHA), plus a remote MCP server in my home config.",
        solution:
          "That is the scanner working as intended. The gaps are written down as hardening work: pin actions by SHA, and verify checksums in the install script. A security tool that cannot report on itself is marketing.",
      },
      {
        title: "False positives in history",
        problem:
          "Scanning all git blobs flagged 88 criticals in my own repo, mostly the evil fixtures and detector strings committed on purpose, plus entropy hits on go.sum hashes.",
        solution:
          "Baselines accept known fingerprints so CI fails only on new findings. The lesson travels: treat history findings as a rotation list, not a verdict, and rotate anything real.",
      },
    ],
    outcome: [
      "pkgV v1.0.1 ships as a single Go binary: prebuilt release binaries, go install, and a multi-arch Docker image. go test ./... and go vet pass, and the README demo output reproduces exactly — a curl|bash payload and an AWS key (redacted) as criticals, a malicious postinstall and a lndash typosquat as highs, nothing executed.",
      "The honest summary: pkgV is a fast static scanner, not antivirus or an EDR. It cannot see runtime behaviour, custom encodings, or zero-days. What it can do is make the pre-run review a habit instead of a hope.",
    ],
    next: [
      "Verify release checksums (and sign binaries) in the install script instead of trusting HTTPS alone.",
      "Pin GitHub Actions by SHA in my own workflows, as the scanner keeps reminding me.",
      "Graph yarn/pnpm lockfiles; today the dependency graph covers npm, Cargo and Composer.",
    ],
    related: [
      { label: "Delete is a lie: pkgV deep research and phones", to: "/blog/pkgv-deep-research-phones" },
      { label: "Detecting Poisoned MCP Tool Descriptions", to: "/blog/agent-lens-poisoned-mcp-tools" },
    ],
  },
  {
    slug: "dlq-inspector",
    name: "DLQ Inspector",
    kicker: "Recovery you can audit",
    category: "Distributed systems",
    year: "2026",
    status: "Shipping · v1.1",
    live: null,
    github: "https://github.com/HalxDocs/dlq_inspector",
    summary:
      "A local CLI for dead-letter queues. Inspect what failed, group it, dry-run the replay, and recover without adding a second outage.",
    role: "Solo engineer. CLI, adapters, recovery model, releases.",
    duration: "2026",
    stack: ["Go", "Cobra", "SQLite", "SQS", "RabbitMQ"],
    metrics: [
      { value: "110+", label: "downloads" },
      { value: "5", label: "failure classes" },
      { value: "0", label: "messages lost by design" },
    ],
    problem: [
      "Every team I've worked with has a dead-letter queue. Almost none of them has a recovery process. Messages pile up, someone opens a dashboard, skims two payloads, and replays the batch. Then the duplicates show up.",
      "The queue isn't really the problem. Replay is. It's an operation with side effects, and most tools treat it like a button.",
    ],
    constraints: [
      "SQS, RabbitMQ, Kafka. Operators shouldn't have to relearn recovery for each broker.",
      "Credentials and payloads stay on the machine. This is a local CLI, not another dashboard asking for production access.",
      "At-least-once is real. The tool should make duplicates visible instead of pretending they won't happen.",
      "One bad message can't take down the run.",
    ],
    architecture: {
      caption: "Look first. Replay last.",
      layers: [
        {
          label: "Sources",
          nodes: ["SQS adapter", "RabbitMQ adapter", "Kafka adapter", "Local fixtures"],
        },
        {
          label: "Analyze",
          nodes: ["Canonical envelope", "Classifier", "Schema check", "Duplicate detection"],
        },
        {
          label: "Plan",
          nodes: ["Dry-run", "Destination mapping", "Rate limit", "Circuit breaker"],
        },
        {
          label: "Execute",
          nodes: ["Replay worker", "Idempotency keys", "Per-message state", "Audit log"],
        },
      ],
      note:
        "The dry-run and the real replay use the same plan. A preview that lies is worse than no preview.",
    },
    decisions: [
      {
        title: "Sort the pile before touching it",
        body:
          "Each message gets a class: transient, poison, schema-invalid, duplicate, or unknown. I'd rather see the shape of the queue before I move anything. Unknown is allowed. Guessing is not.",
        tradeoff:
          "The classifier is sometimes wrong. The tool shows the evidence and lets me override it. I don't want it pretending to be certain.",
      },
      {
        title: "Publish, then delete",
        body:
          "Replay writes to the destination first and removes from the DLQ second. If the process dies in between, I get a duplicate. A duplicate is annoying. A lost message is gone.",
        tradeoff:
          "Consumers have to be idempotent. I can generate keys, but I can't make another service honor them.",
      },
      {
        title: "Dry-run is the default",
        body:
          "The first run produces a plan: counts by class, destination, sample payloads, estimated time, and the operations that would happen. Replay needs a separate confirmation.",
        tradeoff:
          "Two paths, and they have to share code. If the planner and executor drift, the preview becomes theater.",
      },
      {
        title: "Keys from message identity",
        body:
          "Each replay gets a key derived from the message and the batch. It gives downstream something stable to dedupe on when the broker redelivers.",
        tradeoff:
          "Plenty of consumers ignore idempotency keys. The audit output shows that instead of hiding it.",
      },
      {
        title: "Write down what happened",
        body:
          "Inspect, classify, replay, skip, fail. All of it goes into a local audit log with before and after state, operator, time, and batch. Six weeks later I want to know who replayed what.",
        tradeoff:
          "Audit logs need redaction and storage. An audit log that leaks secrets is just another incident.",
      },
    ],
    challenges: [
      {
        title: "The message that kills the inspector",
        problem:
          "A malformed payload panicked a decoder and took down the whole batch. One bad message shouldn't end the run.",
        solution:
          "Per-message panic recovery, size limits before decode, and a sandboxed classification step. Bad payloads become rows with errors.",
      },
      {
        title: "Half the batch succeeded",
        problem:
          "Publishing to the destination can work while deleting from the source fails. Retrying the whole batch makes a second wave of duplicates.",
        solution:
          "Per-message state and resume. The tool retries the uncertain step and flags anything that needs a human.",
      },
      {
        title: "Replay storms",
        problem:
          "Thousands of messages at full speed is a self-inflicted outage. The broker throttles, the consumer falls over, and I've recreated the original failure.",
        solution:
          "Token bucket, bounded concurrency, circuit breaker. Slow recovery is still recovery.",
      },
    ],
    outcome: [
      "v1.1, 110+ downloads, and a recovery flow I trust. The bigger win was writing the article. Putting the pipeline on paper exposed how much risk was hiding inside \"just replay it\".",
    ],
    next: [
      "Add brokers without letting broker-specific weirdness leak into the core.",
      "Simulate replay against the schema before executing.",
      "Export audit reports a team can actually review.",
    ],
    related: [
      {
        label: "Dead-Letter Queues: Designing Safe Message Recovery",
        to: "/blog/dead-letter-queues-safe-recovery",
      },
    ],
  },
  {
    slug: "engineering-skills",
    name: "Halx Engineering Skills",
    kicker: "118 skills an agent loads on demand, not all at once",
    category: "Agent tooling",
    year: "2026",
    status: "Shipping · v0.2.0",
    live: null,
    github: "https://github.com/HalxDocs/my-engineering-skills",
    summary:
      "A library of 118 portable Agent Skills in Markdown — distributed systems, backend, databases, security, AI-agent engineering — validated by Python tooling, with a generated registry and CI gates. For OpenCode, Hermes, and any skills-compatible agent.",
    role: "Solo engineer. Skill content, validator, registry/catalogue generators, installer, CI.",
    duration: "2026",
    stack: ["Markdown", "Python", "JSON Schema", "GitHub Actions", "Agent Skills"],
    metrics: [
      { value: "118", label: "skills" },
      { value: "19", label: "domains" },
      { value: "165k", label: "words of skill content" },
    ],
    problem: [
      "AI coding agents default to generic advice unless you hand them something specific. Prompt packs answer that, and then rot: nobody validates them, the catalogue drifts from the files, and half the entries are the same prompt reworded. I wanted skills I could treat like production documentation — reviewed, structured, and checked by a machine before a human trusts them.",
      "Halx Engineering Skills is that library: portable SKILL.md files across 19 domains (14 distributed-systems skills, 20 playbooks, backend, databases, security, and more), each with frontmatter metadata and references, plus the tooling that keeps the whole tree honest.",
    ],
    constraints: [
      "Portable Agent Skills format, not tied to one agent. OpenCode and Hermes are primary and documented; other skills-compatible agents are secondary, and plain Markdown works anywhere.",
      "The registry and catalogue are generated from validated skill files. Hand-editing a generated file is out of bounds; CI checks with --check.",
      "No invented benchmarks, citations, endorsements, adoption statistics, or compliance claims. A skill is not a certification.",
      "The installer never overwrites existing skills without --force, records what it owns in a manifest, and uninstalls only its own files.",
      "Validation warnings stay visible. Necessary, not sufficient: human technical review still decides.",
    ],
    architecture: {
      caption:
        "Write skills once in Markdown. Everything downstream — validation, registry, catalogue, install — is derived and checked.",
      layers: [
        {
          label: "Skills",
          nodes: ["118 SKILL.md files", "19 domains", "Playbooks (20)", "References + checklists"],
        },
        {
          label: "Tooling",
          nodes: ["validate.py", "build_registry.py", "generate_catalog.py", "install.sh"],
        },
        {
          label: "Generated",
          nodes: ["registry/skills.json", "Skill catalogue", "Clean-check in CI"],
        },
        {
          label: "Gates",
          nodes: ["JSON Schemas", "Link checking", "Security heuristics", "Unit tests (31)"],
        },
      ],
      note:
        "The agent sees each skill's name and description, then loads the matching skill on demand. The library is 118 files; the context cost per task is one.",
    },
    decisions: [
      {
        title: "Markdown with a contract",
        body:
          "Each skill is SKILL.md with YAML frontmatter (name, description, tags, version, maturity, references) validated against JSON Schemas, plus adjacent reference files where depth earns it. Plain enough to read in any editor, structured enough to validate by machine.",
        tradeoff:
          "Frontmatter discipline on every file. One missing description and the skill is invisible to agent discovery, which the validator treats as an error, not a warning.",
      },
      {
        title: "Generate what humans would drift",
        body:
          "registry/skills.json and the catalogue are built from the validated skill tree by scripts, and CI re-runs the generators with --check. The catalogue in the README cannot silently lag the files, because the build fails when it does.",
        tradeoff:
          "Generator bugs become catalogue bugs. The 31 unit tests exist mostly to keep the derivation boring and predictable.",
      },
      {
        title: "Treat downloaded skills as code",
        body:
          "A skill is instructions an agent executes, so the validator scans skill text with security heuristics, and the installer is conservative: preview with --dry-run, install a subset by name, never overwrite without --force, uninstall only manifest-owned files.",
        tradeoff:
          "The scanner flags my own teaching content — the prompt-injection-defense skill warns on itself, linux-systems warns on its cautionary examples. Those warnings are kept visible rather than tuned away.",
      },
      {
        title: "Progressive disclosure over dumping context",
        body:
          "Skills are discovered by name and description and loaded only when the task matches. There is a force-load path (\"use the code-review skill on this PR\") for when the agent guesses wrong.",
        tradeoff:
          "Discovery quality depends on how well each description states its trigger conditions. Writing descriptions became most of the editing work.",
      },
    ],
    challenges: [
      {
        title: "The validator argues with its own lessons",
        problem:
          "The security pass reported 11 warnings on a clean run, including prompt-injection phrases inside the prompt-injection-defense skill and a remote-script example in linux-systems. Suppressing them would teach the validator to look away.",
        solution:
          "Warnings stay as review prompts with locations. The summary is honest: 118 skills, 0 errors, 11 warnings, PASSED (with warnings). Zero errors is the gate; warnings are the part a human still reads.",
      },
      {
        title: "Thin domains are visible by design",
        problem:
          "Observability and technical-writing have one skill each while playbooks have twenty. A generated catalogue makes the gaps impossible to hide, which is either a feature or an embarrassment depending on the day.",
        solution:
          "That visibility is the point. The catalogue is the roadmap: thin domains are where the next skills earn their keep instead of a 21st playbook nobody asked for.",
      },
      {
        title: "Installer safety",
        problem:
          "A skills installer that clobbers a user's existing agent setup would destroy trust faster than any bad skill. Overwrite and uninstall semantics are where tools like this do damage.",
        solution:
          "Manifest-owned files only, no overwrite without --force, subset installs, and a dry-run. The installer can also be skipped entirely by pointing the agent at the checkout.",
      },
    ],
    outcome: [
      "v0.2.0 ships 118 skills across 19 domains (about 165k words), with validation passing at 0 errors, 31 unit tests green, and CI covering validation, links, security and releases. It installs into OpenCode and Hermes today and stays portable Markdown for everything else.",
      "The uncomfortable truth the validator keeps repeating: structural checks prove a skill is well-formed, not that it is right. Review dates, maturity labels and references exist so a reader can judge that part themselves.",
    ],
    next: [
      "Deepen the one-skill domains (observability, technical writing) before adding more playbooks.",
      "Test discovery against more Agent Skills-compatible agents and record what actually loads.",
      "Keep the commit-per-change discipline: the roadmap ambition is volume with review, not volume instead of it.",
    ],
    related: [
      { label: "Detecting Poisoned MCP Tool Descriptions", to: "/blog/agent-lens-poisoned-mcp-tools" },
      { label: "Scan before you run: what pkgV checks, and what it cannot", to: "/blog/scan-before-you-run-pkgv" },
    ],
  },
  {
    slug: "aegis",
    name: "Aegis",
    kicker: "Two implementations, one truth",
    category: "Distributed systems",
    year: "2026",
    status: "Live lab",
    live: "https://aegis-labx.vercel.app/",
    github: "https://github.com/HalxDocs/aegis",
    summary:
      "A deterministic failure simulator in Go, a TypeScript port, and a drift guard that checks both still describe the same world.",
    role: "Solo engineer. Simulator, port, drift guard, browser lab.",
    duration: "2026",
    stack: ["Go", "TypeScript", "React", "JSONL"],
    metrics: [
      { value: "4", label: "failure scenarios" },
      { value: "2", label: "implementations" },
      { value: "0", label: "wall-clock reads" },
    ],
    problem: [
      "Distributed systems are hard to learn from a real cluster. The interesting failure happens once, at 2am, and turns into a story. You can't rewind it.",
      "A simulator helps, but only if it's deterministic. And if the browser explainer is a separate implementation, it can quietly start describing a different system.",
    ],
    constraints: [
      "Same scenario and seed, same bytes. Every time.",
      "Virtual time. No wall clock in the engine.",
      "Two implementations that must agree, in two languages.",
      "The browser lab has to explain causes, not just draw boxes.",
    ],
    architecture: {
      caption:
        "One scenario, two engines, one trace format. The guard is what makes two implementations safe.",
      layers: [
        {
          label: "Input",
          nodes: ["Scenario", "Seed", "Virtual clock"],
        },
        {
          label: "Engines",
          nodes: ["Go simulator", "TypeScript port"],
        },
        {
          label: "Contract",
          nodes: ["JSONL events", "Sequence IDs", "Causal links"],
        },
        {
          label: "Proof",
          nodes: ["Trace normalization", "Drift guard", "CI gate"],
        },
        {
          label: "Explainer",
          nodes: ["Timeline", "Span tree", "Why did this happen?"],
        },
      ],
      note:
        "The Go engine and the TypeScript port share a format, not code. That's what makes the guard meaningful, and also what makes drift possible.",
    },
    decisions: [
      {
        title: "Determinism first",
        body:
          "Virtual time, a seeded scheduler, stable ordering, and sequence numbers from the recorder. If two runs differ, the simulator is broken.",
        tradeoff:
          "Every scenario is explicit. No ambient concurrency, no sleeps. More work to write a scenario, less work to trust it.",
      },
      {
        title: "JSONL is the contract",
        body:
          "Both implementations emit line-delimited events with the same schema. The port stays idiomatic instead of being a line-by-line translation.",
        tradeoff:
          "Schemas drift. Normalization becomes real code. A loose contract lets a difference hide in a field nobody checks.",
      },
      {
        title: "Put the guard in CI",
        body:
          "Replay a scenario through both engines, normalize the traces, fail the build on a semantic mismatch. Without it, two implementations are twice the risk.",
        tradeoff:
          "Normalization can hide a real bug. The guard needs its own negative tests, or it's just a green checkmark.",
      },
      {
        title: "Explain the cause, not the shape",
        body:
          "Events link to their causes. The browser panel can unwind \"why did suspicion arrive late?\" through the trace instead of guessing in the UI.",
        tradeoff:
          "The engine records more state. Every scenario pays for it.",
      },
    ],
    challenges: [
      {
        title: "Time formatting",
        problem:
          "Go and TypeScript format time differently. A trace can look identical on screen and differ in the bytes the guard compares.",
        solution:
          "Integer ticks, canonical formatting at the boundary, and tests for the normalization rules.",
      },
      {
        title: "Same tick, different order",
        problem:
          "Two events at the same virtual tick came out in different orders and the guard screamed about drift that didn't exist.",
        solution:
          "Sequence IDs and deterministic tie-breakers. Ordering is part of the contract.",
      },
      {
        title: "The guard was lying",
        problem:
          "I audited the guard and found normalization rules dropping fields. It was passing because it wasn't looking.",
        solution:
          "Field coverage checks and negative fixtures that must fail. Now the guard proves it can see drift.",
      },
    ],
    outcome: [
      "Aegis Lab runs four scenarios in the browser. Repeat runs are byte-identical, and the guard has caught real mismatches. I trust it more now that I've tried to break it.",
      "The bigger lesson: \"two implementations agree\" doesn't mean much until you've tested the agreement itself.",
    ],
    next: [
      "Membership changes and clock skew.",
      "Property-based scenarios with shrinking.",
      "A trace format other simulators can use.",
    ],
    related: [
      {
        label: "Two Implementations, One Truth",
        to: "/blog/two-implementations-one-truth",
      },
    ],
  },
  {
    slug: "myshoplet",
    name: "Myshoplet",
    kicker: "Commerce for businesses that run on DMs",
    category: "Product engineering",
    year: "2025 — ongoing",
    status: "Live · in production",
    live: "https://myshoplet.com",
    github: null,
    summary:
      "A storefront and order system for Nigerian small businesses, built for vendors who started on WhatsApp and need something that can keep up.",
    role: "Full-stack engineer. Storefront, orders, vendor tools, payments.",
    duration: "Ongoing",
    stack: ["Next.js", "TypeScript", "Paystack", "Vercel"],
    metrics: [
      { value: "65+", label: "daily orders" },
      { value: "100+", label: "active vendors" },
      { value: "1", label: "storefront, many shops" },
    ],
    problem: [
      "A lot of small businesses in Nigeria sell through WhatsApp. The catalogue is a camera roll. The order book is a chat. Payment proof is a screenshot. Delivery status is whatever the vendor remembers.",
      "It works until it doesn't. Orders get lost, customers pay twice, and nobody can answer \"where is my order?\" without scrolling.",
    ],
    constraints: [
      "Mobile first, and the network is not always there.",
      "Paystack, including bank transfers and the messy confirmation step.",
      "Vendors need to run their own shop without seeing each other's orders.",
      "The people using it are not technical. If onboarding needs a call, it's too complicated.",
    ],
    architecture: {
      caption:
        "One order record. The storefront, vendor console, and delivery timeline are views over it.",
      layers: [
        {
          label: "Customer",
          nodes: ["Storefront", "Product pages", "Checkout", "Order tracking"],
        },
        {
          label: "Commerce",
          nodes: ["Order API", "State machine", "Pricing", "Delivery states"],
        },
        {
          label: "Vendors",
          nodes: ["Vendor console", "Catalogue", "Fulfilment", "Scoped data"],
        },
        {
          label: "Money",
          nodes: ["Paystack checkout", "Webhooks", "Idempotency", "Reconciliation"],
        },
      ],
      note:
        "If chat says one thing and the order record says another, the order record wins.",
    },
    decisions: [
      {
        title: "Orders move through states",
        body:
          "Placed, paid, accepted, packed, dispatched, delivered, cancelled. Illegal transitions get rejected. I don't want a stale webhook to move a delivered order back to pending.",
        tradeoff:
          "More states to explain and more code. But \"lost order\" becomes a visible state instead of a support mystery.",
      },
      {
        title: "Payment webhooks are not trustworthy",
        body:
          "Paystack events repeat. They arrive late. They arrive out of order. I store event IDs, guard transitions, and keep a reconciliation view for payments that don't match an order.",
        tradeoff:
          "A table and a lot of edge cases. The alternative is charging someone twice and hearing about it on WhatsApp.",
      },
      {
        title: "Tenant boundaries in the data layer",
        body:
          "Every vendor query is scoped. The console can't accidentally return another shop's orders because there is no unscoped read to call.",
        tradeoff:
          "More plumbing in every endpoint. Still cheaper than retrofitting isolation after a leak.",
      },
      {
        title: "Build for a bad connection",
        body:
          "Small payloads, forms that survive a refresh, and a retry that doesn't lose the cart. Checkout doesn't assume fibre.",
        tradeoff:
          "Fewer fancy interactions. The app feels quieter, which is fine.",
      },
    ],
    challenges: [
      {
        title: "The webhook that arrived twice",
        problem:
          "A repeated Paystack event double-credited an order, and then a stale event tried to move it backwards.",
        solution:
          "Dedupe by event ID and guard every transition. Paid doesn't go back to pending.",
      },
      {
        title: "Vendor onboarding",
        problem:
          "Non-technical vendors needed to add products and fulfil orders without calling me.",
        solution:
          "A constrained console with defaults, inline validation, and a storefront preview before publishing.",
      },
      {
        title: "Where is my order?",
        problem:
          "The answer lived in a chat.",
        solution:
          "Delivery states owned by the vendor or admin, with a customer timeline. The answer is a page now.",
      },
    ],
    outcome: [
      "Myshoplet runs 65+ orders a day across 100+ vendors. It replaced a chat workflow with an order record that can be tracked and supported.",
      "The lesson wasn't about the storefront. It was about making money and state agree when the network, the webhook, and the human all do something unexpected.",
    ],
    next: [
      "Tell vendors what to restock.",
      "Sync inventory across channels.",
      "Real courier tracking instead of manual states.",
    ],
    related: [],
  },
  {
    slug: "274lab",
    name: "274Lab",
    kicker: "A 26-week exam engine",
    category: "Product engineering",
    year: "2025 — ongoing",
    status: "Live · in production",
    live: "https://274lab.com",
    github: null,
    summary:
      "A 26-week JAMB practice platform with weekly timed quizzes, real +4/−1 scoring, and a backend that owns the clock.",
    role: "Full-stack engineer. Product, quiz engine, analytics, backend.",
    duration: "Ongoing",
    stack: ["React", "Vite", "Go", "PostgreSQL", "Paystack"],
    metrics: [
      { value: "250+", label: "students on the platform" },
      { value: "800+", label: "quizzes taken" },
      { value: "26", label: "weeks of structured practice" },
    ],
    problem: [
      "JAMB is one exam, four subjects, 200 minutes, and it decides where a lot of Nigerian students go to university. Most preparation is still random past questions. You get an answer key, not a picture of what you're bad at.",
      "Three things go wrong. Nobody measures weak topics. Nobody practices weekly. And almost nobody practices with the real scoring: +4 for correct, −1 for wrong, 0 for blank. Guessing feels free until exam day.",
      "274Lab turns the last 274 days into 26 weeks. One timed quiz window a week. Real scoring. A breakdown that tells you which subject is dragging the total down.",
    ],
    constraints: [
      "Quiz window: Friday and Saturday, one hour. The server decides when it closes.",
      "25 questions per subject, shuffled, with the options shuffled too.",
      "JAMB scoring exactly. Practice should hurt the same way the exam does.",
      "It has to run on cheap Android phones and bad networks.",
      "One backend and Postgres. I don't have an ops team.",
    ],
    architecture: {
      caption:
        "The client shows the quiz. The backend owns the window, the score, and access.",
      layers: [
        {
          label: "Client",
          nodes: ["Installable PWA", "Timed quiz", "Result review", "Dashboard"],
        },
        {
          label: "API",
          nodes: ["Go HTTP", "Quiz service", "Access checks", "Rate limits", "Deadline"],
        },
        {
          label: "Data",
          nodes: ["PostgreSQL", "Attempts", "Question versions", "Subscriptions"],
        },
        {
          label: "Read",
          nodes: ["Leaderboard", "Consistency tiers", "Per-subject analytics"],
        },
        {
          label: "Reach",
          nodes: ["Push notifications", "Weekly WhatsApp report"],
        },
      ],
      note:
        "The countdown is a display. The server's clock is the one that counts.",
    },
    decisions: [
      {
        title: "Score it like JAMB",
        body:
          "+4, −1, 0. The backend computes it from stored answers. Students should learn the cost of a guess before the exam does it for them.",
        tradeoff:
          "Scores look harsh. A 42% can be a decent result under negative marking. The product has to explain that without sounding like an excuse.",
      },
      {
        title: "The server owns the window",
        body:
          "Answers are only accepted during the active window, checked against server time. Refresh the page, change the clock, it doesn't matter.",
        tradeoff:
          "Last-second submissions on bad networks are a pain. There's a grace window and an explicit deadline state. I still don't love how it feels.",
      },
      {
        title: "Shuffle, but keep the paper",
        body:
          "Questions and options are shuffled per attempt. The served order is stored so the review shows exactly what the student saw.",
        tradeoff:
          "More state per attempt. Worth it. \"That question looked different when I took it\" is a bad support thread.",
      },
      {
        title: "Check access at the API",
        body:
          "Two free quizzes, then a Paystack subscription. Entitlement is checked in the backend, not hidden in the UI.",
        tradeoff:
          "Access checks spread across quiz and content routes. Still cheaper than auditing revenue after the fact.",
      },
      {
        title: "Read models for leaderboards",
        body:
          "Leaderboards, tiers, and averages are projections over attempts. The write path stays small, and the dashboard stays fast when a cohort finishes together.",
        tradeoff:
          "A rank can lag. I show it as a snapshot instead of pretending it's live.",
      },
      {
        title: "Meet the phone they have",
        body:
          "Installable PWA, push notifications, and a weekly WhatsApp report for parents or teachers. No app store, no fibre.",
        tradeoff:
          "iOS push is limited. The app degrades instead of pretending every device is the same.",
      },
    ],
    challenges: [
      {
        title: "The last-second submit",
        problem:
          "A student submits at 59:59 on a slow connection. The client says it counted. The server isn't so sure.",
        solution:
          "Server timestamps, a bounded grace window, and an explicit deadline state. The client stops being the authority.",
      },
      {
        title: "Everyone starts at once",
        problem:
          "A cohort opens the quiz together and the leaderboard query takes the result page down.",
        solution:
          "Projections, indexed reads, rate limits. There's a load-test harness in the repo because this happened.",
      },
      {
        title: "Patches mode",
        problem:
          "After June 21, some students need targeted help, not another generic quiz.",
        solution:
          "Flag subjects under 50%, prioritize them in the notification feed, and change the dashboard state so it's obvious.",
      },
    ],
    outcome: [
      "274Lab is live with 250+ students and 800+ quizzes. Timing, scoring, access, and analytics all live on the server, which is where they belong.",
      "Keeping it to one Go service and Postgres was the right call. I've seen what happens when a small product gets a service mesh.",
    ],
    next: [
      "Adaptive practice based on weak topics.",
      "Teacher and school dashboards.",
      "Offline mode that doesn't corrupt attempts.",
    ],
    related: [],
  },
  {
    slug: "fiskana",
    name: "Fiskana",
    kicker: "Tax preparation that says what it will not do",
    category: "Product engineering",
    year: "2026",
    status: "Live · launched",
    live: "https://fiskana.africa",
    github: "https://github.com/HalxDocs/fiskana",
    summary:
      "Tax-compliance software for Nigeria. Fiskana prepares invoices, checks Rev360 figures, keeps evidence and runs sourced compliance checks. It does not file to NRS or claim accreditation.",
    role: "Founder and engineer. Product, backend, invoicing, verification.",
    duration: "Ongoing",
    stack: ["Go", "Gin", "React", "TypeScript", "PostgreSQL", "Redis", "Bachs"],
    metrics: [
      { value: "7.5%", label: "VAT added automatically" },
      { value: "4%", label: "Development Levy checked" },
      { value: "12", label: "Rev360 periods per check" },
    ],
    problem: [
      "VAT invoicing and Rev360 checks are hard to get right because a portal shows a number without explaining what is wrong. Accountants are caught in the middle, blamed for penalties and failed uploads.",
      "The tempting shortcut was to draw an IRN, a QR code, or a claim of filing. But no approved NRS channel was live. The product has to be honest about what it checks and who still files.",
    ],
    constraints: [
      "Honesty is a feature: no fake IRN, no filing QR, no claim of NRS accreditation.",
      "Fiskana prepares and checks. The human responsible for filing files.",
      "VAT at 7.5%; CIT at 30%, or 0% for a qualifying small company; 4% Development Levy.",
      "Issued invoices are immutable; corrections are separate credit notes.",
      "Evidence logs are append-only; corrections are notes, not edits.",
      "Every compliance finding needs a source, confidence level, and rule ID.",
    ],
    architecture: {
      caption:
        "One source of truth for tax rules, a small append-only record layer, and comparison checks that turn portal confusion into inspectable findings.",
      layers: [
        {
          label: "Surfaces",
          nodes: ["Invoicing", "Compliance Health Check", "Rev360 Rescue", "Evidence Log", "Accountant portal"],
        },
        {
          label: "API",
          nodes: ["Go / Gin", "Customer realm", "Admin realm", "Tenant scoping", "Rate limits"],
        },
        {
          label: "Rules",
          nodes: ["Pure functions", "Versioned rule set", "Sourced rules", "CIT check", "Penalty check"],
        },
        {
          label: "Data",
          nodes: ["PostgreSQL", "Append-only audit", "Immutable invoices", "Credit notes", "Subscriptions"],
        },
        {
          label: "Money",
          nodes: ["Bachs checkout", "Signed webhooks", "HMAC", "Plan expiry", "No auto-renew"],
        },
      ],
      note:
        "Rev360 checks are comparisons. Fiskana has no access to NRS; figures are typed by the user.",
    },
    decisions: [
      {
        title: "Say what it will not do",
        body:
          "The boundary is explicit in the landing page, legal copy, API and invoice output: no NRS filing yet, no IRN or filing QR, no tax payment, no accreditation.",
        tradeoff:
          "The product sounds less dramatic. Honesty beats a demo that looks complete.",
      },
      {
        title: "Immutable records, separate corrections",
        body:
          "Issued invoices cannot be edited. A correction is a separate immutable credit note. Evidence attempts are append-only; corrections are added as notes.",
        tradeoff:
          "The user must think in corrections, not edit history. That is the point.",
      },
      {
        title: "Pure rules, sourced output",
        body:
          "Core computation is pure. Findings print rule IDs, legal references, confidence, source, and pending practitioner review.",
        tradeoff:
          "More work to keep a versioned source for every number. Less chance of a magic figure.",
      },
      {
        title: "Separate confirmed from estimated exposure",
        body:
          "The Health Check never blends confirmed and estimated exposure into one scary number.",
        tradeoff:
          "The output is longer. The result is more honest.",
      },
      {
        title: "Evidence log for portal failure",
        body:
          "Attempts record what happened, with timestamps, Rev360 references, receipt references, and corrections. A payment-status checklist and waiver/extension draft exist, not a promise of a waiver.",
        tradeoff:
          "More records to keep. Far better than arguing from screenshots in DMs.",
      },
      {
        title: "No auto-renew, signed webhooks",
        body:
          "One-time plans last 30 days. Payment events are signed, verified and idempotent. Callbacks alone never grant access; plan expiry and overrides are audited.",
        tradeoff:
          "Users must renew deliberately. The operator keeps control.",
      },
    ],
    challenges: [
      {
        title: "Portal shows something strange",
        problem:
          "Rev360 can show nil tax, missing other income, a wrong levy base, WHT problems, or unit errors without explaining which document is wrong.",
        solution:
          "Computation Check compares expected CIT and 4% Development Levy against figures copied from Rev360. Findings like C2, C5, C6, C7, plus a pre-upload checklist, point at what to hold or correct.",
      },
      {
        title: "Penalty that should not exist",
        problem:
          "A penalty can appear for a filing that was missed, a payment that never reconciled, or a return nobody completed.",
        solution:
          "Penalty and Ledger Check recomputes penalties from a cited rule set, checks unclaimed WHT credits, missing receipts, duplicate references, and tenant mismatches. A waiver letter can be drafted; the accountant reviews and signs.",
      },
      {
        title: "Fake completion is tempting",
        problem:
          "A prototype can look finished by drawing an IRN or filing QR, or claiming submission happened.",
        solution:
          "Submit/retry paths return a clear not-live result. IRN and filing QR appear only after a real filing exists.",
      },
      {
        title: "Broadcast with zero recipients",
        problem:
          "Admin broadcast can look sent while no email addresses are reachable.",
        solution:
          "Audience counts are shown before sending; in-app delivery works without email. Failed or unconfigured email does not pretend success.",
      },
    ],
    outcome: [
      "Fiskana is launched at fiskana.africa. The public promise is exactly the boundary: Fiskana prepares and checks. You file.",
      "The engineering lesson was that honesty changes architecture. No-fake-filing is not a marketing note; it changes output formats, endpoint responses, legal copy, and tests.",
    ],
    next: [
      "Direct filing to NRS once an approved channel is proven.",
      "Accountant evidence packs and document drafts.",
      "Developer API, E-invoice Preflight, Tax Rules API, signed compliance webhooks.",
    ],
    related: [
      { label: "What Fiskana Is and What It Actually Does", to: "/blog/what-is-fiskana" },
    ],
  },
];

export function getCaseStudy(slug) {
  return caseStudies.find((study) => study.slug === slug) ?? null;
}
