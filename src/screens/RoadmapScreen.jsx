import React from "react";
import { HOURS } from "../data/skills";
import { Logo, BackButton, DiffBadge, ProgressBar } from "../components/UI";

function SkillCard({ skill, done, onToggle, level }) {
  const hrs = (HOURS[level] || HOURS.Beginner)[skill.diff] || 10;
  return (
    <div
      className="card"
      onClick={() => onToggle(skill.name)}
      style={{
        padding: 16,
        cursor: "pointer",
        opacity: done ? 0.55 : 1,
        border: `1px solid ${done ? "#7C3AED" : "var(--border)"}`,
        background: done ? "rgba(124,58,237,.07)" : "var(--surface)",
        transition: "all 0.2s",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
        <input type="checkbox" checked={!!done} readOnly style={{ marginTop: 3 }} />
        <div style={{ flex: 1 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              marginBottom: 8,
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontWeight: 600,
                fontSize: 14,
                textDecoration: done ? "line-through" : "none",
                color: done ? "var(--muted)" : "var(--text)",
              }}
            >
              {skill.name}
            </span>
            {skill.overlap && (
              <span
                className="chip"
                style={{
                  background: "rgba(6,182,212,.15)",
                  color: "#67e8f9",
                  fontSize: 10,
                }}
              >
                ⚡ Shared
              </span>
            )}
          </div>
          <div
            style={{
              display: "flex",
              gap: 8,
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <DiffBadge diff={skill.diff} />
            <span style={{ fontSize: 12, color: "var(--muted)" }}>
              ~{hrs}h
            </span>
            <a
              href={skill.resource}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              style={{
                fontSize: 12,
                color: "#06B6D4",
                textDecoration: "none",
                marginLeft: "auto",
              }}
            >
              Resource →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function WeekSection({ week, skills, checked, onToggle, level }) {
  const doneInWeek = skills.filter((s) => checked[s.name]).length;
  return (
    <div style={{ marginBottom: 36 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 14,
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg,#7C3AED,#06B6D4)",
            borderRadius: 10,
            padding: "5px 16px",
            fontSize: 13,
            fontWeight: 700,
            color: "#fff",
            flexShrink: 0,
          }}
        >
          Week {week}
        </div>
        <div style={{ height: 1, flex: 1, background: "var(--border)" }} />
        <span
          style={{ fontSize: 12, color: "var(--muted)", flexShrink: 0 }}
        >
          {doneInWeek}/{skills.length}
        </span>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: 12,
        }}
      >
        {skills.map((s) => (
          <SkillCard
            key={s.name}
            skill={s}
            done={checked[s.name]}
            onToggle={onToggle}
            level={level}
          />
        ))}
      </div>
    </div>
  );
}

export default function RoadmapScreen({
  plan, checked, setChecked, profile,
  onDash, onBack, pct, doneCount, total,
}) {
  const toggle = (name) =>
    setChecked((c) => ({ ...c, [name]: !c[name] }));

  return (
    <div className="screen fade-up" style={{ padding: "32px 20px" }}>
      <div style={{ maxWidth: 880, margin: "0 auto" }}>
        {/* Top bar */}
        <div style={{ marginBottom: 8 }}>
          <Logo size="sm" />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 22,
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div>
            <BackButton onClick={onBack} />
            <h2
              style={{
                fontFamily: "'Syne','Space Grotesk',sans-serif",
                fontWeight: 800,
                fontSize: 26,
                marginBottom: 4,
              }}
            >
              Your Roadmap
            </h2>
            <p style={{ color: "var(--muted)", fontSize: 13 }}>
              {profile.level} · {profile.timeline} · {profile.time}/day
            </p>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div
              className="card"
              style={{ padding: "10px 18px", textAlign: "center" }}
            >
              <div
                className="grad-text"
                style={{ fontSize: 22, fontWeight: 800 }}
              >
                {pct}%
              </div>
              <div style={{ fontSize: 11, color: "var(--muted)" }}>
                Complete
              </div>
            </div>
            <button
              className="btn-primary"
              onClick={onDash}
              style={{ padding: "12px 20px", borderRadius: 12, fontSize: 14 }}
            >
              Dashboard →
            </button>
          </div>
        </div>

        {/* Progress summary */}
        <div
          className="card"
          style={{ padding: "14px 18px", marginBottom: 32 }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 13,
              color: "var(--muted)",
              marginBottom: 10,
            }}
          >
            <span>{doneCount} of {total} skills done</span>
            <span>{pct}%</span>
          </div>
          <ProgressBar pct={pct} height={10} />
        </div>

        {/* Weeks */}
        {plan.map(({ week, skills }) => (
          <WeekSection
            key={week}
            week={week}
            skills={skills}
            checked={checked}
            onToggle={toggle}
            level={profile.level}
          />
        ))}
      </div>
    </div>
  );
}
