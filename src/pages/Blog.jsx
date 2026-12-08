import { Link } from "react-router-dom";
import LikeButton from "../components/LikeButton";
import { posts } from "../data/posts";

export default function Blog() {
  return (
    <section
      style={{
        maxWidth: 640,
        margin: "0 auto",
        padding: "48px 20px 72px",
        color: "var(--text)",
        minHeight: "100vh",
      }}
    >
      <p className="label" style={{ marginBottom: 12 }}>Writing</p>

      <h1
        style={{
          fontSize: 20,
          fontWeight: 500,
          letterSpacing: "-0.01em",
          lineHeight: 1.3,
          color: "var(--text)",
          marginBottom: 8,
        }}
      >
        Notes from the build.
      </h1>

      <p
        style={{
          fontSize: 13.5,
          lineHeight: 1.6,
          color: "var(--text-muted)",
          maxWidth: 480,
          marginBottom: 32,
        }}
      >
        Things I&apos;ve had to figure out while building. Mostly from bugs, outages, and code I had to maintain.
      </p>

      <div className="blog-list-head">
        <p className="label">All writing</p>
        <span className="font-mono">{posts.length} posts</span>
      </div>

      <div className="blog-posts">
        {posts.map((post) => (
          <div className="post-row" key={post.slug}>
            <Link to={post.slug} className="post-link">
              {post.coverImage && (
                <img
                  src={post.coverImage}
                  alt=""
                  className="post-cover"
                  loading="lazy"
                />
              )}

              <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 5 }}>
                <span
                  className="font-mono"
                  style={{
                    fontSize: 10,
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                    color: "var(--text-dim)",
                  }}
                >
                  {post.tag}
                </span>
                <span
                  className="font-mono"
                  style={{ fontSize: 10, color: "var(--text-dim)", opacity: 0.6 }}
                >
                  {post.date}
                </span>
              </div>

              <h2
                style={{
                  fontSize: 14.5,
                  fontWeight: 500,
                  lineHeight: 1.4,
                  color: "var(--text)",
                  marginBottom: 4,
                }}
              >
                {post.title}
              </h2>

              <p
                style={{
                  fontSize: 12.5,
                  lineHeight: 1.55,
                  color: "var(--text-muted)",
                  margin: 0,
                }}
              >
                {post.excerpt}
              </p>
            </Link>

            <LikeButton slug={post.slug} variant="compact" />
          </div>
        ))}
      </div>

      <div className="work-cta">
        <div>
          <h2>Open to backend, platform, and consulting work.</h2>
          <p>
            I can walk through any of these in more detail, or help you build one.
          </p>
        </div>
        <div className="work-cta-actions">
          <a
            href="https://cal.com/halxdocs"
            target="_blank"
            rel="noreferrer"
            className="cta-btn"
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
          <a href="mailto:halxdocs@gmail.com" className="email-link">
            Email me
          </a>
        </div>
      </div>
    </section>
  );
}
