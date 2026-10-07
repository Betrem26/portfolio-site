"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { href: "#about",        label: "About"        },
  { href: "#skills",       label: "Skills"       },
  { href: "#projects",     label: "Projects"     },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact",      label: "Contact"      },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark,   setIsDark]   = useState(true);

  // Scroll listener
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Apply theme class to <html> on every toggle
  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.remove("light-mode");
      html.classList.add("dark-mode");
    } else {
      html.classList.remove("dark-mode");
      html.classList.add("light-mode");
    }
  }, [isDark]);

  return (
    <header className={`navbar${scrolled ? " scrolled" : ""}`}>
      <div className="navbar-inner">

        {/* Logo */}
        <a href="#home" className="navbar-logo">
          <div className="navbar-logo-box">YA</div>
          <span className="navbar-logo-text">
            Yoseph<span className="navbar-logo-dot">.</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="navbar-nav">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="navbar-actions">
          {/* Theme toggle */}
          <button
            className="navbar-theme-btn"
            onClick={() => setIsDark(p => !p)}
            aria-label="Toggle theme"
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="17" height="17">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="17" height="17">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1"  x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22"  y1="4.22"  x2="5.64"  y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1"  y1="12" x2="3"  y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22"  y1="19.78" x2="5.64"  y2="18.36"/>
                <line x1="18.36" y1="5.64"  x2="19.78" y2="4.22"/>
              </svg>
            )}
          </button>

          {/* Request Resume */}
          <a href="mailto:betrem26@gmail.com?subject=Resume Request" className="navbar-cv-btn">
            Request Resume
          </a>
        </div>

        {/* Hamburger */}
        <button
          className="navbar-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span style={{ transform: menuOpen ? "rotate(45deg) translate(4px,5px)" : "none" }} />
          <span style={{ opacity: menuOpen ? 0 : 1 }} />
          <span style={{ transform: menuOpen ? "rotate(-45deg) translate(4px,-5px)" : "none" }} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`navbar-mobile${menuOpen ? " open" : ""}`}>
        <nav className="navbar-mobile-nav">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="nav-link" onClick={() => setMenuOpen(false)}>{l.label}</a>
          ))}
          <a
            href="mailto:betrem26@gmail.com?subject=Resume Request"
            className="navbar-cv-btn"
            style={{ textAlign: "center", marginTop: "8px" }}
            onClick={() => setMenuOpen(false)}
          >
            Request Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
