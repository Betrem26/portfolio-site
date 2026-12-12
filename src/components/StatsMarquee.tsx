"use client";

const stats = [
  { icon: "⚡", label: "YEARS EXPERIENCE",   value: "3+"  },
  { icon: "🛠️", label: "TECHNOLOGIES",        value: "20+" },
  { icon: "🚀", label: "PROJECTS COMPLETED", value: "11+" },
  { icon: "📱", label: "PLATFORMS",           value: "3"   },
  { icon: "🤝", label: "SATISFIED CLIENTS",  value: "5+"  },
];

export default function StatsMarquee() {
  const doubled = [...stats, ...stats];
  return (
    <div className="marquee-wrapper">
      <div className="marquee-inner">
        {doubled.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "0 44px", whiteSpace: "nowrap" }}>
            <span style={{ fontSize: "1.25rem" }}>{s.icon}</span>
            <span style={{ color: "var(--accent)", fontWeight: 700, fontSize: "1rem" }}>{s.value}</span>
            <span style={{ color: "var(--text-muted)", fontWeight: 600, fontSize: "0.78rem", letterSpacing: "0.12em" }}>{s.label}</span>
            <span style={{ color: "var(--card-border)", fontSize: "0.9rem", marginLeft: "28px" }}>✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
