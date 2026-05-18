import React from "react";

/* ── Logo ─────────────────────────────────────────────── */
export function Logo({ size = "md" }) {
  const sizes = {
    sm: { box: 28, font: 14, label: 11 },
    md: { box: 40, font: 20, label: 13 },
    lg: { box: 52, font: 26, label: 16 },
  };
  const s = sizes[size] || sizes.md;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div
        className="logo-mark"
        style={{ width: s.box, height: s.box, fontSize: s.font }}
      >
        🔥
      </div>
      <span
        style={{
          fontFamily: "'Syne', 'Space Grotesk', sans-serif",
          fontWeight: 800,
          fontSize: s.label,
          color: "#a78bfa",
          letterSpacing: 2,
          textTransform: "uppercase",
        }}
      >
        PrepForge
      </span>
    </div>
  );
}

/* ── Dark / Light toggle ───────────────────────────────── */
export function ThemeToggle({ dark, setDark }) {
  return (
    <button
      onClick={() => setDark(!dark)}
      style={{
        position: "absolute",
        top: 20,
        right: 20,
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        padding: "8px 14px",
        cursor: "pointer",
        color: "var(--text)",
        fontSize: 18,
        zIndex: 20,
        transition: "all 0.2s",
      }}
      aria-label="Toggle theme"
    >
      {dark ? "☀️" : "🌙"}
    </button>
  );
}

/* ── Back button ────────────────────────────────────────── */
export function BackButton({ onClick }) {
  return (
    <button className="btn-back" onClick={onClick} style={{ marginBottom: 20 }}>
      ← Back
    </button>
  );
}

/* ── Difficulty Badge ───────────────────────────────────── */
const DIFF_COLORS = {
  Easy:   { bg: "rgba(16,185,129,.15)",  color: "#6ee7b7" },
  Medium: { bg: "rgba(245,158,11,.15)",  color: "#fcd34d" },
  Hard:   { bg: "rgba(239,68,68,.15)",   color: "#fca5a5" },
};
export function DiffBadge({ diff }) {
  const c = DIFF_COLORS[diff] || DIFF_COLORS.Medium;
  return (
    <span className="chip" style={{ background: c.bg, color: c.color }}>
      {diff}
    </span>
  );
}

/* ── Progress Bar ───────────────────────────────────────── */
export function ProgressBar({ pct, height = 10 }) {
  return (
    <div className="progress-track" style={{ height }}>
      <div className="progress-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

/* ── Stat Card ──────────────────────────────────────────── */
export function StatCard({ icon, value, label }) {
  return (
    <div
      className="card"
      style={{ padding: 20, textAlign: "center", userSelect: "none" }}
    >
      <div style={{ fontSize: 26, marginBottom: 8 }}>{icon}</div>
      <div
        className="grad-text"
        style={{ fontSize: 28, fontWeight: 800, marginBottom: 4 }}
      >
        {value}
      </div>
      <div style={{ fontSize: 12, color: "var(--muted)" }}>{label}</div>
    </div>
  );
}

/* ── Section title ──────────────────────────────────────── */
export function SectionTitle({ children, sub }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <h2
        style={{
          fontFamily: "'Syne','Space Grotesk',sans-serif",
          fontWeight: 800,
          fontSize: "clamp(24px,4vw,32px)",
          marginBottom: sub ? 6 : 0,
        }}
      >
        {children}
      </h2>
      {sub && (
        <p style={{ color: "var(--muted)", fontSize: 14 }}>{sub}</p>
      )}
    </div>
  );
}
