// Blog index data. Shared by the blog page and per-route SEO metadata.
export const posts = [
  {
    slug: "/blog/pkgv-deep-research-phones",
    title: "Delete is a lie: pkgV deep research, git history, and scanning from your phone",
    date: "December 2026",
    dateISO: "2026-12-14",
    excerpt:
      "The secret you removed still lives in git history, the payload is hiding under ROT13, and your phone can now run the scanner. pkgV deep research decodes second-stage payloads, catches disguised and look-alike files, flags binaries buried in history, and runs natively on Android or entirely in a phone browser — without ever executing the code it checks.",
    tag: "Security",
    coverImage: "/blog/pkgv-deep-cover.png",
  },
  {
    slug: "/blog/immutable-invoices-credit-note-correction-ledger",
    title: "Correct a mistake without rewriting history: immutable invoices and credit notes",
    date: "December 2026",
    dateISO: "2026-12-08",
    excerpt:
      "A simple system-design guide to protecting original invoices, adding separate corrections, calculating remaining balances, handling kobo rounding, and stopping two requests from over-crediting.",
    tag: "System Design",
    coverImage: "/blog/immutable-ledger-cover.png",
  },
  {
    slug: "/blog/agent-lens-poisoned-mcp-tools",
    title: "I Built a Security Scanner That Detects Poisoned MCP Tool Descriptions in Go",
    date: "December 2026",
    dateISO: "2026-12-02",
    excerpt:
      "When APIs become tools for AI agents, descriptions become part of the attack surface. Here's the heuristic scanner I added to reqit to catch poisoned MCP definitions.",
    tag: "Security",
  },
  {
    slug: "/blog/what-is-fiskana",
    title: "What Fiskana Is and What It Actually Does",
    date: "December 2026",
    dateISO: "2026-12-01",
    excerpt:
      "A plain description of the product, including the line it does not cross. Fiskana prepares and checks. You file.",
    tag: "Product",
  },
  {
    slug: "/blog/dead-letter-queues-safe-recovery",
    title: "Dead-Letter Queues: Designing Safe Message Recovery in Distributed Systems",
    date: "November 2026",
    dateISO: "2026-11-10",
    excerpt:
      "Why replaying a failed batch is never just a button, and what a safe recovery path actually needs.",
    tag: "Distributed Systems",
  },
  {
    slug: "/blog/signed-run-receipts",
    title: "Every API Request Now Leaves a Signed Receipt",
    date: "November 2026",
    dateISO: "2026-11-04",
    excerpt:
      "reqit 2.6.0 writes a redacted, hash-chained, signed receipt for every run. What is inside one, how verification works, and where the guarantee stops.",
    tag: "Release",
  },
  {
    slug: "/blog/one-engine-many-doors",
    title: "One Engine, Many Doors",
    date: "November 2026",
    dateISO: "2026-11-02",
    excerpt:
      "One Go package sits behind reqit's desktop app, CLI, runner, scheduler, load tester, and MCP server. Here's how that holds up.",
    tag: "Architecture",
  },
  {
    slug: "/blog/http-request-engine-in-go",
    title: "Building an HTTP Request Engine in Go",
    date: "November 2026",
    dateISO: "2026-11-01",
    excerpt:
      "What happens between hitting Send and getting a response: connection reuse, auth, timeouts, and timing each phase with httptrace.",
    tag: "Engineering",
  },
  {
    slug: "/blog/two-implementations-one-truth",
    title: "Two Implementations, One Truth",
    date: "November 2026",
    dateISO: "2026-11-01",
    excerpt:
      "A Go simulator and a TypeScript port can both look right and still describe different systems. Here's how I check, and what happened when I audited the check.",
    tag: "Case Study",
  },
  {
    slug: "/blog/learning-raft-in-go",
    title: "Learning Raft by Building It in Go",
    date: "October 2026",
    dateISO: "2026-10-15",
    excerpt:
      "What building Raft actually taught me about distributed systems, from RPC and timeouts to why agreeing is harder than connecting.",
    tag: "Distributed Systems",
  },
  {
    slug: "/blog/why-i-built-reqit",
    title: "Why I Built Reqit",
    date: "October 2026",
    dateISO: "2026-10-10",
    excerpt:
      "reqit started with a small annoyance: an API client that wanted an account before it would send a request. So I built the one I wanted.",
    tag: "Build Story",
  },
];

export const getPost = (slug) => posts.find((post) => post.slug === slug) ?? null;
