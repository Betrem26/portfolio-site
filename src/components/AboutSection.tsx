import { aboutInfo } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section id="about" style={{ background: "var(--section-alt)", padding: "96px 0", transition: "background 0.4s" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>

        {/* Header */}
        <div style={{ marginBottom: "56px" }}>
          <span className="section-tag">// who am i</span>
          <h2 style={{ fontSize: "clamp(1.9rem,4vw,2.6rem)", fontWeight: 800, color: "var(--text-h)", lineHeight: 1.15 }}>
            About <span className="gradient-text">Me</span>
          </h2>
        </div>

        {/* Two-col grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "64px" }}>

          {/* LEFT */}
          <div>
            <p style={{ color: "var(--text-body)", lineHeight: 1.85, fontSize: "0.95rem", marginBottom: "32px" }}>
              {aboutInfo.bio}
            </p>

            {/* Details grid */}
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px",
              background: "var(--card-bg)", border: "1px solid var(--card-border)",
              borderRadius: "16px", padding: "24px", marginBottom: "28px",
              transition: "background 0.3s, border-color 0.3s",
            }}>
              {aboutInfo.details.map((d) => (
                <div key={d.label} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)" }}>
                    {d.label}
                  </span>
                  <span style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--text-h)", transition: "color 0.3s" }}>
                    {d.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href="mailto:betrem26@gmail.com?subject=Resume Request" className="btn-primary"
                style={{ padding: "11px 22px", fontSize: "0.875rem", gap: "8px" }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="15" height="15">
                  <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/>
                </svg>
                Request Resume
              </a>
              <a href="mailto:betrem26@gmail.com" className="btn-outline"
                style={{ padding: "11px 22px", fontSize: "0.875rem", gap: "8px" }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="15" height="15">
                  <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/>
                </svg>
                Contact Me
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

            {/* Education */}
            <div className="card-base" style={{ padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "rgba(124,58,237,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem", flexShrink: 0 }}>
                  {aboutInfo.education.icon}
                </div>
                <div>
                  <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "5px" }}>Education</p>
                  <p style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--text-h)", lineHeight: 1.3 }}>
                    {aboutInfo.education.degree} · {aboutInfo.education.detail}
                  </p>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-body)", marginTop: "5px" }}>
                    {aboutInfo.education.institution} · {aboutInfo.education.period}
                  </p>
                </div>
              </div>
            </div>

            {/* Current Role */}
            <div className="card-base" style={{ padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "rgba(59,130,246,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem", flexShrink: 0 }}>
                  {aboutInfo.currentRole.icon}
                </div>
                <div>
                  <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "5px" }}>Current Role</p>
                  <p style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--text-h)" }}>{aboutInfo.currentRole.title}</p>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-body)", marginTop: "5px" }}>
                    {aboutInfo.currentRole.company} · {aboutInfo.currentRole.period}
                  </p>
                  <span style={{
                    display: "inline-block", marginTop: "10px",
                    fontSize: "0.72rem", fontWeight: 600,
                    padding: "3px 12px", borderRadius: "999px",
                    background: "rgba(16,185,129,0.1)",
                    border: "1px solid rgba(16,185,129,0.25)",
                    color: "var(--accent-green)",
                  }}>
                    {aboutInfo.currentRole.type}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Facts */}
            <div style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)", borderRadius: "16px", padding: "24px", transition: "background 0.3s" }}>
              <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "18px" }}>
                Quick Facts
              </p>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                {aboutInfo.quickFacts.map((f, i) => (
                  <li key={i} style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "0.875rem", color: "var(--text-body)" }}>
                    <span>{f.icon}</span><span>{f.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
