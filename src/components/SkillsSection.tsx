"use client";

import { useEffect, useRef, useState } from "react";
import { skillGroups, allTechnologies } from "@/data/portfolio";

function SkillBar({ name, percent }: { name: string; percent: number }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setTimeout(() => setWidth(percent), 120); observer.disconnect(); } },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [percent]);

  return (
    <div ref={ref} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text-body)" }}>{name}</span>
        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--accent)" }}>{percent}%</span>
      </div>
      <div className="skill-bar-bg">
        <div className="skill-bar-fill" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" style={{ background: "var(--page-bg)", padding: "96px 0", transition: "background 0.4s" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>

        {/* Header */}
        <div style={{ marginBottom: "56px" }}>
          <span className="section-tag">// what i work with</span>
          <h2 style={{ fontSize: "clamp(1.9rem,4vw,2.6rem)", fontWeight: 800, color: "var(--text-h)", lineHeight: 1.15 }}>
            Skills &amp; <span className="gradient-text">Technologies</span>
          </h2>
        </div>

        {/* Skill groups */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "24px", marginBottom: "32px" }}>
          {skillGroups.map((group) => (
            <div key={group.category} className="card-base" style={{ padding: "28px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "22px" }}>
                <div style={{ width: "42px", height: "42px", borderRadius: "11px", background: "rgba(124,58,237,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.25rem" }}>
                  {group.icon}
                </div>
                <h3 style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--text-h)" }}>{group.category}</h3>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                {group.skills.map((s) => <SkillBar key={s.name} name={s.name} percent={s.percent} />)}
              </div>
            </div>
          ))}
        </div>

        {/* Tech cloud */}
        <div style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)", borderRadius: "16px", padding: "28px", transition: "background 0.3s" }}>
          <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "20px" }}>
            All Technologies
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {allTechnologies.map((tech) => (
              <span key={tech} className="tech-badge">{tech}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
