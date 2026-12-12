"use client";

import { useState } from "react";
import { certificates, type Certificate } from "@/data/portfolio";

type CertCat = "All" | "Full-Stack" | "Mobile Dev" | "Frontend" | "Backend" | "Tools & DevOps";
const certFilters: CertCat[] = ["All", "Full-Stack", "Frontend", "Backend", "Mobile Dev", "Tools & DevOps"];

const badge: Record<string, { bg: string; color: string; border: string }> = {
  "Full-Stack":     { bg: "rgba(124,58,237,0.1)", color: "#a78bfa", border: "rgba(124,58,237,0.3)" },
  Frontend:         { bg: "rgba(59,130,246,0.1)", color: "#60a5fa", border: "rgba(59,130,246,0.3)" },
  Backend:          { bg: "rgba(16,185,129,0.1)", color: "#34d399", border: "rgba(16,185,129,0.3)" },
  "Mobile Dev":     { bg: "rgba(245,158,11,0.1)", color: "#fbbf24", border: "rgba(245,158,11,0.3)" },
  "Tools & DevOps": { bg: "rgba(239,68,68,0.1)",  color: "#f87171", border: "rgba(239,68,68,0.3)"  },
};

function CertCard({ cert }: { cert: Certificate }) {
  const b = badge[cert.category] ?? badge["Full-Stack"];
  const [hover, setHover] = useState(false);
  return (
    <div className="card-base" style={{ padding: "22px", display: "flex", flexDirection: "column", gap: "14px" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" }}>
        <div style={{ width: "42px", height: "42px", borderRadius: "11px", background: "rgba(124,58,237,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", flexShrink: 0 }}>
          {cert.icon}
        </div>
        <span style={{ background: b.bg, color: b.color, border: `1px solid ${b.border}`, fontSize: "0.65rem", fontWeight: 700, padding: "3px 10px", borderRadius: "999px", letterSpacing: "0.05em", textTransform: "uppercase" }}>
          {cert.category}
        </span>
      </div>
      <div style={{ flex: 1 }}>
        <h3 style={{ fontWeight: 700, fontSize: "0.875rem", color: "var(--text-h)", marginBottom: "5px", lineHeight: 1.4 }}>{cert.title}</h3>
        <p style={{ fontSize: "0.75rem", color: "var(--accent)", marginBottom: "2px", fontWeight: 500 }}>{cert.issuer}</p>
        <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginBottom: "10px" }}>{cert.date}</p>
        <p style={{ fontSize: "0.78rem", color: "var(--text-body)", lineHeight: 1.65 }}>{cert.description}</p>
      </div>
      {cert.link && (
        <a href={cert.link} target="_blank" rel="noopener noreferrer"
          style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "0.75rem", fontWeight: 600, color: hover ? "var(--accent)" : "var(--text-muted)", textDecoration: "none", transition: "color 0.2s", alignSelf: "flex-start" }}
          onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13">
            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
            <polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
          View Certificate
        </a>
      )}
    </div>
  );
}

export default function CertificatesSection() {
  const [active, setActive] = useState<CertCat>("All");
  const filtered = active === "All" ? certificates : certificates.filter((c) => c.category === active);
  const counts: Record<string, number> = { All: certificates.length };
  certificates.forEach((c) => { counts[c.category] = (counts[c.category] || 0) + 1; });

  return (
    <section id="certificates" style={{ background: "var(--page-bg)", padding: "96px 0", transition: "background 0.4s" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>

        <div style={{ marginBottom: "40px" }}>
          <span className="section-tag">// achievements</span>
          <h2 style={{ fontSize: "clamp(1.9rem,4vw,2.6rem)", fontWeight: 800, color: "var(--text-h)", lineHeight: 1.15 }}>
            Certificates &amp; <span className="gradient-text">Learning</span>
          </h2>
          <p style={{ marginTop: "8px", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            {certificates.length} verified learning milestones
          </p>
        </div>

        {/* Filters */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "36px" }}>
          {certFilters.map((f) => {
            const on = active === f;
            return (
              <button key={f} onClick={() => setActive(f)} style={{
                background: on ? "var(--accent)" : "var(--card-bg)",
                color:      on ? "#fff" : "var(--text-body)",
                border:     `1px solid ${on ? "var(--accent)" : "var(--card-border)"}`,
                borderRadius: "8px", padding: "6px 14px",
                fontSize: "0.78rem", fontWeight: 600, cursor: "pointer",
                transition: "all 0.2s", display: "inline-flex", alignItems: "center", gap: "5px",
              }}>
                {f}
                {f !== "All" && counts[f] && (
                  <span style={{ background: on ? "rgba(255,255,255,0.2)" : "rgba(124,58,237,0.12)", color: on ? "#fff" : "var(--accent)", borderRadius: "999px", padding: "0 6px", fontSize: "0.68rem" }}>
                    {counts[f]}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: "20px", marginBottom: "32px" }}>
          {filtered.map((cert) => <CertCard key={cert.title} cert={cert} />)}
        </div>

        {/* CV card */}
        <div style={{
          display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap",
          background: "linear-gradient(135deg,rgba(124,58,237,0.07),rgba(59,130,246,0.05))",
          border: "1px solid var(--card-border-hover)",
          borderRadius: "16px", padding: "28px",
          transition: "background 0.3s",
        }}>
          <div style={{ width: "52px", height: "52px", borderRadius: "13px", background: "rgba(124,58,237,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.6rem", flexShrink: 0 }}>📄</div>
          <div style={{ flex: 1, minWidth: "200px" }}>
            <h3 style={{ fontWeight: 700, fontSize: "1rem", color: "var(--text-h)", marginBottom: "5px" }}>Curriculum Vitae</h3>
            <p style={{ fontSize: "0.82rem", color: "var(--accent)", marginBottom: "3px" }}>Full-Stack & Mobile Developer · Addis Ababa, Ethiopia</p>
            <p style={{ fontSize: "0.78rem", color: "var(--text-body)" }}>Complete CV with projects, skills, and professional experience.</p>
          </div>
          <a href="/downloads/Yoseph_Aderaw_Resume.pdf" download className="btn-primary" style={{ padding: "11px 20px", fontSize: "0.85rem", gap: "8px", flexShrink: 0 }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="7,10 12,15 17,10"/><line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
