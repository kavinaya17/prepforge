import React from "react";
import { ROLES } from "../data/roles";
import { Logo, BackButton } from "../components/UI";

function RoleCard({ role, selected, onToggle }) {
  const on = selected.includes(role.id);
  return (
    <button
      onClick={() => onToggle(role.id)}
      style={{
        textAlign: "left",
        padding: 16,
        borderRadius: 14,
        border: `1px solid ${on ? "#7C3AED" : "var(--border)"}`,
        background: on ? "rgba(124,58,237,.14)" : "var(--surface)",
        cursor: "pointer",
        transition: "all 0.2s",
        boxShadow: on ? "0 0 20px rgba(124,58,237,.22)" : "none",
        fontFamily: "inherit",
        width: "100%",
      }}
      aria-pressed={on}
    >
      <div style={{ fontSize: 26, marginBottom: 8 }}>{role.e}</div>
      <div
        style={{
          fontWeight: 700, fontSize: 13,
          color: "var(--text)", marginBottom: 4,
        }}
      >
        {role.t}
      </div>
      <div style={{ fontSize: 12, color: "var(--muted)" }}>{role.d}</div>
      {on && (
        <div style={{ marginTop: 10 }}>
          <span
            className="chip"
            style={{
              background: "rgba(124,58,237,.2)",
              color: "#a78bfa",
              fontSize: 11,
            }}
          >
            ✓ Selected
          </span>
        </div>
      )}
    </button>
  );
}

export default function RolesScreen({ selected, setSelected, onGenerate, onBack }) {
  const toggle = (id) =>
    setSelected((s) =>
      s.includes(id) ? s.filter((x) => x !== id) : [...s, id]
    );

  const allSkills = selected.flatMap(
    (id) => ROLES.find((r) => r.id === id)?.s || []
  );
  const overlapCount = allSkills.length - new Set(allSkills).size;

  return (
    <div
      className="screen fade-up"
      style={{ padding: "32px 20px 120px" }}
    >
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <BackButton onClick={onBack} />

        <div style={{ marginBottom: 16 }}>
          <Logo size="sm" />
        </div>

        <div style={{ marginBottom: 24 }}>
          <h2
            style={{
              fontFamily: "'Syne','Space Grotesk',sans-serif",
              fontWeight: 800,
              fontSize: "clamp(24px,4vw,32px)",
              marginBottom: 6,
            }}
          >
            Choose Your Career Path
          </h2>
          <p style={{ color: "var(--muted)", fontSize: 14 }}>
            Select one or more roles — we'll build a combined roadmap for you
          </p>
        </div>

        {/* Overlap banner */}
        {selected.length >= 2 && (
          <div
            className="fade-up"
            style={{
              marginBottom: 24,
              padding: "12px 18px",
              borderRadius: 12,
              background: "rgba(6,182,212,.08)",
              border: "1px solid rgba(6,182,212,.25)",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span>⚡</span>
            <span style={{ color: "#67e8f9", fontSize: 14, fontWeight: 600 }}>
              {overlapCount} skills overlap across your selected roles — learn them once and save time!
            </span>
          </div>
        )}

        {/* Role grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(195px, 1fr))",
            gap: 12,
            marginBottom: 24,
          }}
        >
          {ROLES.map((role) => (
            <RoleCard
              key={role.id}
              role={role}
              selected={selected}
              onToggle={toggle}
            />
          ))}
        </div>

        {/* Sticky CTA */}
        <div style={{ position: "sticky", bottom: 16 }}>
          <button
            className="btn-primary"
            onClick={onGenerate}
            disabled={selected.length === 0}
            style={{
              width: "100%",
              padding: 18,
              borderRadius: 16,
              fontSize: 17,
            }}
          >
            {selected.length === 0
              ? "Select at least one role"
              : `Generate My Roadmap (${selected.length} role${selected.length > 1 ? "s" : ""}) →`}
          </button>
        </div>
      </div>
    </div>
  );
}
