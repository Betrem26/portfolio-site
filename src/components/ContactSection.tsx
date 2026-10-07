"use client";

import { useState } from "react";
import { personalInfo } from "@/data/portfolio";

const contactItems = [
  { icon: "📧", label: "Email",    value: personalInfo.email,    href: `mailto:${personalInfo.email}` },
  { icon: "📞", label: "Phone",    value: personalInfo.phone,    href: `tel:${personalInfo.phone}` },
  { icon: "💬", label: "Telegram", value: "@Jph2126",            href: personalInfo.telegram },
  { icon: "🐙", label: "GitHub",   value: "github.com/Betrem26", href: personalInfo.github },
  { icon: "📍", label: "Location", value: personalInfo.location, href: null },
];

const socialLinks = [
  {
    label: "GitHub", href: personalInfo.github,
    icon: <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>,
  },
  {
    label: "Telegram", href: personalInfo.telegram,
    icon: <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>,
  },
  {
    label: "LinkedIn", href: personalInfo.linkedin,
    icon: <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
  },
];

function ContactItem({ item }: { item: typeof contactItems[0] }) {
  const [hover, setHover] = useState(false);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "16px", background: "var(--card-bg)", border: "1px solid var(--card-border)", borderRadius: "13px", padding: "16px", transition: "background 0.3s, border-color 0.3s" }}>
      <div style={{ width: "42px", height: "42px", borderRadius: "11px", background: "rgba(124,58,237,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", flexShrink: 0 }}>
        {item.icon}
      </div>
      <div>
        <p style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "3px" }}>{item.label}</p>
        {item.href ? (
          <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
            style={{ fontSize: "0.875rem", fontWeight: 600, color: hover ? "var(--accent)" : "var(--text-h)", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
          >{item.value}</a>
        ) : (
          <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--text-h)" }}>{item.value}</p>
        )}
      </div>
    </div>
  );
}

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, message: form.message }),
      });
      const data = await res.json() as { success?: boolean; error?: string };
      if (res.ok && data.success) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setErrorMsg(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  };

  return (
    <section id="contact" style={{ background: "var(--section-alt)", padding: "96px 0", transition: "background 0.4s" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>

        <div style={{ marginBottom: "56px" }}>
          <span className="section-tag">// let&apos;s talk</span>
          <h2 style={{ fontSize: "clamp(1.9rem,4vw,2.6rem)", fontWeight: 800, color: "var(--text-h)", lineHeight: 1.15 }}>
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p style={{ marginTop: "12px", fontSize: "0.95rem", color: "var(--text-body)", maxWidth: "480px", lineHeight: 1.75 }}>
            Have a project in mind or want to collaborate? I&apos;d love to hear from you.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "56px" }}>

          {/* Contact info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {contactItems.map((item) => <ContactItem key={item.label} item={item} />)}

            {/* Social row */}
            <div style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)", borderRadius: "13px", padding: "20px", transition: "background 0.3s" }}>
              <p style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "14px" }}>Find me on</p>
              <div style={{ display: "flex", gap: "10px" }}>
                {socialLinks.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label={s.label} title={s.label}>{s.icon}</a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            {[
              { id: "cn", label: "Your Name",    type: "text",  field: "name",    ph: "John Doe"          },
              { id: "ce", label: "Email Address", type: "email", field: "email",   ph: "john@example.com"  },
            ].map((f) => (
              <div key={f.id}>
                <label htmlFor={f.id} style={{ display: "block", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>{f.label}</label>
                <input id={f.id} type={f.type} className="form-input" placeholder={f.ph}
                  value={form[f.field as keyof typeof form]}
                  onChange={(e) => setForm((p) => ({ ...p, [f.field]: e.target.value }))}
                  required />
              </div>
            ))}
            <div>
              <label htmlFor="cm" style={{ display: "block", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>Message</label>
              <textarea id="cm" className="form-input" placeholder="Tell me about your project…"
                rows={5} style={{ resize: "none" }}
                value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                required />
            </div>

            {status === "sent" && (
              <div style={{ padding: "12px 16px", borderRadius: "10px", background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", color: "#10b981", fontSize: "0.875rem", fontWeight: 600 }}>
                ✓ Message sent! I&apos;ll get back to you soon.
              </div>
            )}
            {status === "error" && (
              <div style={{ padding: "12px 16px", borderRadius: "10px", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444", fontSize: "0.875rem", fontWeight: 600 }}>
                {errorMsg}
              </div>
            )}
            <button type="submit" className="btn-primary"
              style={{ padding: "14px 24px", fontSize: "0.9rem", gap: "8px", justifyContent: "center", opacity: status === "sending" ? 0.65 : 1, cursor: status === "sending" ? "not-allowed" : "pointer" }}
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending…"
               : status === "sent"    ? "✓ Message Sent!"
               : <>Send Message <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg></>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
