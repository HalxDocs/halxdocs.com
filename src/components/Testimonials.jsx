import { testimonials } from "../data/testimonials";

export default function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section
      className="testimonials-section"
      style={{ maxWidth: 640, margin: "0 auto", padding: "56px 20px 0", color: "var(--text)" }}
    >
      <p className="label" style={{ marginBottom: 12 }}>
        What people say
      </p>
      <h2 style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 16 }}>
        From people who used it
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {testimonials.map((item) => (
          <figure key={item.name + item.quote} style={{ margin: 0, padding: "12px 0", borderTop: "1px solid var(--border)" }}>
            <blockquote style={{ margin: 0, fontSize: 13.5, lineHeight: 1.65, color: "var(--text-muted)" }}>
              {item.quote}
            </blockquote>
            <figcaption style={{ marginTop: 8, fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
              {item.name} · {item.role}
              {item.project ? ` · ${item.project}` : ""}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
