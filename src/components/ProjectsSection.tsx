"use client";

import { useState } from "react";
import { projects, type Project } from "@/data/portfolio";

type FilterType = "All" | "Full-Stack" | "Web" | "Mobile";
const filters: FilterType[] = ["All", "Full-Stack", "Web", "Mobile"];

const catStyle: Record<string, { bg: string; color: string; border: string }> = {
  "Full-Stack": { bg: "rgba(124,58,237,0.1)", color: "#a78bfa", border: "rgba(124,58,237,0.3)" },
  Web:          { bg: "rgba(59,130,246,0.1)", color: "#60a5fa", border: "rgba(59,130,246,0.3)" },
  Mobile:       { bg: "rgba(16,185,129,0.1)", color: "#34d399", border: "rgba(16,185,129,0.3)" },
};

function ProjectCard({ p }: { p: Project }) {
  const s = catStyle[p.category] ?? catStyle.Web;
  const [ghHover,   setGhHover]   = useState(false);
  const [liveHover, setLiveHover] = useState(false);

  return (
    <div className="card-base" style={{ padding: "22px", display: "flex", flexDirection: "column", gap: "16px" }}>
      {/* Header row */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" }}>
        <div style={{ width: "42px", height: "42px", borderRadius: "11px", background: "rgba(124,58,237,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", flexShrink: 0 }}>
          {p.icon}
        </div>
        <span style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}`, fontSize: "0.68rem", fontWeight: 700, padding: "3px 10px", borderRadius: "999px", letterSpacing: "0.04em" }}>
          {p.category}
        </span>
      </div>

      {/* Content */}
      <div style={{ flex: 1 }}>
        <h3 style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--text-h)", marginBottom: "8px", lineHeight: 1.4 }}>{p.title}</h3>
        <p style={{ fontSize: "0.82rem", color: "var(--text-body)", lineHeight: 1.7 }}>{p.description}</p>
      </div>

      {/* Tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {p.tags.map((tag) => <span key={tag} className="tech-badge">{tag}</span>)}
      </div>

      {/* Links */}
      <div style={{ display: "flex", gap: "18px", paddingTop: "4px", borderTop: "1px solid var(--card-border)" }}>
        {p.github !== "https://github.com/Betrem26" && (
          <a href={p.github} target="_blank" rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.78rem", fontWeight: 600, color: ghHover ? "var(--accent)" : "var(--text-muted)", textDecoration: "none", transition: "color 0.2s", paddingTop: "10px" }}
            onMouseEnter={() => setGhHover(true)} onMouseLeave={() => setGhHover(false)}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </a>
        )}
        {p.live && (
          <a href={p.live} target="_blank" rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.78rem", fontWeight: 600, color: liveHover ? "var(--accent-2)" : "var(--text-muted)", textDecoration: "none", transition: "color 0.2s", paddingTop: "10px" }}
            onMouseEnter={() => setLiveHover(true)} onMouseLeave={() => setLiveHover(false)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
              <polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [active, setActive] = useState<FilterType>("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);
  const counts: Record<string, number> = { All: projects.length };
  projects.forEach((p) => { counts[p.category] = (counts[p.category] || 0) + 1; });

  return (
    <section id="projects" style={{ background: "var(--section-alt)", padding: "96px 0", transition: "background 0.4s" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>

        {/* Header */}
        <div style={{ marginBottom: "40px" }}>
          <span className="section-tag">// what i&apos;ve built</span>
          <h2 style={{ fontSize: "clamp(1.9rem,4vw,2.6rem)", fontWeight: 800, color: "var(--text-h)", lineHeight: 1.15 }}>
            <span className="gradient-text">Projects</span>
          </h2>
          <p style={{ marginTop: "8px", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            {projects.length} projects across web, mobile, and full-stack
          </p>
        </div>

        {/* Filter tabs */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "36px" }}>
          {filters.map((f) => {
            const on = active === f;
            return (
              <button key={f} onClick={() => setActive(f)} style={{
                background:   on ? "var(--accent)" : "var(--card-bg)",
                color:        on ? "#fff" : "var(--text-body)",
                border:       `1px solid ${on ? "var(--accent)" : "var(--card-border)"}`,
                borderRadius: "9px", padding: "8px 18px",
                fontSize: "0.85rem", fontWeight: 600, cursor: "pointer",
                transition: "all 0.2s", display: "inline-flex", alignItems: "center", gap: "7px",
              }}>
                {f}
                <span style={{
                  background: on ? "rgba(255,255,255,0.2)" : "rgba(124,58,237,0.12)",
                  color:      on ? "#fff" : "var(--accent)",
                  borderRadius: "999px", padding: "1px 7px",
                  fontSize: "0.72rem", fontWeight: 700,
                }}>
                  {counts[f] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: "20px" }}>
          {filtered.map((p) => <ProjectCard key={p.title} p={p} />)}
        </div>
      </div>
    </section>
  );
}
