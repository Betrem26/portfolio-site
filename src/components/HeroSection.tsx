"use client";

import { useEffect, useState } from "react";
import { personalInfo } from "@/data/portfolio";

const roles = [
  "Full-Stack Developer",
  "Mobile App Engineer",
  "React Native Developer",
  "Backend Architect",
  "React & Next.js Expert",
];

export default function HeroSection() {
  const [roleIndex,   setRoleIndex]   = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting,  setIsDeleting]  = useState(false);
  const [charIndex,   setCharIndex]   = useState(0);

  useEffect(() => {
    const role = roles[roleIndex];
    let t: ReturnType<typeof setTimeout>;
    if (!isDeleting && charIndex <= role.length) {
      setDisplayText(role.slice(0, charIndex));
      t = setTimeout(() => setCharIndex(c => c + 1), 80);
    } else if (!isDeleting && charIndex > role.length) {
      t = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && charIndex > 0) {
      setDisplayText(role.slice(0, charIndex - 1));
      t = setTimeout(() => setCharIndex(c => c - 1), 40);
    } else {
      setIsDeleting(false);
      setRoleIndex(r => (r + 1) % roles.length);
    }
    return () => clearTimeout(t);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section id="home" className="hero-section">
      <div className="hero-dots" />
      <div className="hero-blob hero-blob-left" />
      <div className="hero-blob hero-blob-right" />

      <div className="hero-container">
        <div className="hero-grid">

          {/* ══ LEFT: text ══ */}
          <div className="hero-text">

            {/* Available badge */}
            <div className="available-badge" style={{ marginBottom: "32px" }}>
              <span className="pulse-dot" style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981", flexShrink: 0 }} />
              Available for work
            </div>

            {/* Name */}
            <h1 className="hero-heading">
              Hi, I&apos;m{" "}
              <span className="gradient-text">{personalInfo.firstName}</span>
            </h1>

            {/* Typed role */}
            <div className="hero-role-wrap">
              <span className="hero-role typing-cursor">{displayText}</span>
            </div>

            {/* Tagline */}
            <p className="hero-tagline">{personalInfo.tagline}</p>

            {/* CTA buttons */}
            <div className="hero-cta">
              <a href="#projects" className="hero-btn-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
                View Projects
              </a>
              <a href="#contact" className="hero-btn-outline">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="m2 7 10 7 10-7"/>
                </svg>
                Get in Touch
              </a>
            </div>

            {/* Social links */}
            <div className="hero-socials">
              <span className="hero-socials-label">Find me on</span>
              <div className="hero-socials-icons">
                {[
                  {
                    href: personalInfo.github, label: "GitHub",
                    icon: <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>,
                  },
                  {
                    href: personalInfo.telegram, label: "Telegram",
                    icon: <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>,
                  },
                  {
                    href: personalInfo.linkedin, label: "LinkedIn",
                    icon: <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
                  },
                  {
                    href: `mailto:${personalInfo.email}`, label: "Email",
                    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></svg>,
                  },
                ].map(({ href, label, icon }) => (
                  <a key={label} href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="social-icon" aria-label={label} title={label}
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ══ RIGHT: avatar with floating stat cards ══ */}
          <div className="hero-visual">
            <div className="hero-avatar-scene">

              {/* Floating stat card — top right (Experience) */}
              <div className="hero-stat-card hero-stat-top">
                <div className="hero-stat-icon">⚡</div>
                <div className="hero-stat-info">
                  <span className="hero-stat-label">Experience</span>
                  <span className="hero-stat-value">{personalInfo.stats.experience} Years</span>
                </div>
              </div>

              {/* Avatar with animated ring */}
              <div className="float-animation">
                <div className="profile-ring">
                  <div className="hero-avatar-wrap">
                    <img
                      src="/images/profile.jpg"
                      alt="Yoseph Aderaw"
                      className="hero-avatar-img"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        const fb = e.currentTarget.nextElementSibling as HTMLElement;
                        if (fb) fb.style.display = "flex";
                      }}
                    />
                    <div className="hero-avatar-initials">YA</div>
                  </div>
                </div>
              </div>

              {/* Floating stat card — bottom left (Projects) */}
              <div className="hero-stat-card hero-stat-bottom">
                <div className="hero-stat-icon">🚀</div>
                <div className="hero-stat-info">
                  <span className="hero-stat-label">Projects</span>
                  <span className="hero-stat-value">{personalInfo.stats.projects} Done</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator">
          <span className="scroll-indicator-label">Scroll down</span>
          <div className="scroll-indicator-mouse">
            <div className="scroll-indicator-dot" />
          </div>
        </div>
      </div>
    </section>
  );
}
