import React from "react";
import { ROLES } from "../data/roles";
import { Logo, StatCard, ProgressBar } from "../components/UI";

export default function DashboardScreen({
  pct, doneCount, total, finish,
  profile, selected,
  onRoadmap, onReset,
}) {
  const roleNames = selected
    .map((id) => ROLES.find((r) => r.id === id)?.t)
    .filter(Boolean);

  const stats = [
    { icon: "📚", value: total,            label: "Total Skills"  },
    { icon: "✅", value: doneCount,        label: "Completed"     },
    { icon: "🎯", value: total - doneCount, label: "Remaining"    },
    { icon: "📈", value: `${pct}%`,        label: "Progress"      },
  ];

  return (
    <div className="screen fade-up" style={{ padding: "40px 20px" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 28 }}>
          <Logo size="sm" />
        </div>
        <h2
          style={{
            fontFamily: "'Syne','Space Grotesk',sans-serif",
            fontWeight: 800,
            fontSize: "clamp(24px,4vw,30px)",
            marginBottom: 6,
          }}
        >
          Dashboard
        </h2>
        <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 32 }}>
          Your learning progress at a glance
        </p>

        {/* Stat cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(155px, 1fr))",
            gap: 14,
            marginBottom: 24,
          }}
        >
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>

        {/* Progress card */}
        <div className="card" style={{ padding: 24, marginBottom: 18 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <span style={{ fontWeight: 600 }}>Overall Progress</span>
            <span
              className="grad-text"
              style={{ fontWeight: 800, fontSize: 18 }}
            >
              {pct}%
            </span>
          </div>
          <ProgressBar pct={pct} height={12} />
          <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 14 }}>
            Estimated completion:{" "}
            <strong style={{ color: "var(--text)" }}>{finish}</strong>
          </p>
        </div>

        {/* Profile summary */}
        <div className="card" style={{ padding: 24, marginBottom: 18 }}>
          <p style={{ fontWeight: 600, marginBottom: 12 }}>Study Profile</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {[
              { label: `🎯 ${profile.level}`,    bg: "var(--pur-subtle)", color: "#a78bfa" },
              { label: `⏱️ ${profile.time}/day`, bg: "var(--cyn-subtle)", color: "#67e8f9" },
              { label: `📅 ${profile.timeline}`, bg: "var(--pur-subtle)", color: "#a78bfa" },
            ].map((c) => (
              <span
                key={c.label}
                className="chip"
                style={{
                  background: c.bg,
                  color: c.color,
                  border: `1px solid ${c.color}33`,
                  padding: "5px 14px",
                }}
              >
                {c.label}
              </span>
            ))}
          </div>
        </div>

        {/* Selected roles */}
        {roleNames.length > 0 && (
          <div className="card" style={{ padding: 24, marginBottom: 28 }}>
            <p style={{ fontWeight: 600, marginBottom: 12 }}>Selected Roles</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {roleNames.map((n) => (
                <span
                  key={n}
                  className="chip"
                  style={{
                    background: "var(--surface2)",
                    color: "var(--text)",
                    border: "1px solid var(--border)",
                    padding: "5px 14px",
                    fontSize: 12,
                  }}
                >
                  {n}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button
            className="btn-primary"
            onClick={onRoadmap}
            style={{
              flex: 1, padding: 16, borderRadius: 14,
              fontSize: 15, minWidth: 160,
            }}
          >
            View Roadmap →
          </button>
          <button
            className="btn-ghost"
            onClick={onReset}
            style={{
              flex: 1, padding: 16, borderRadius: 14,
              fontSize: 15, minWidth: 160,
            }}
          >
            Reset Progress 🔄
          </button>
        </div>
      </div>
    </div>
  );
}
