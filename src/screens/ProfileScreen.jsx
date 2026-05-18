import React from "react";
import { Logo, BackButton } from "../components/UI";

const QUESTIONS = [
  {
    field: "level",
    icon: "🎯",
    label: "What's your current level?",
    opts: ["Beginner", "Intermediate", "Advanced"],
  },
  {
    field: "time",
    icon: "⏱️",
    label: "How much can you study per day?",
    opts: ["1 hr", "2 hrs", "3+ hrs"],
  },
  {
    field: "timeline",
    icon: "📅",
    label: "What's your target timeline?",
    opts: ["1 Month", "3 Months", "6 Months"],
  },
];

function OptionGroup({ question, profile, setProfile }) {
  const { field, icon, label, opts } = question;
  return (
    <div style={{ marginBottom: 32 }}>
      <p style={{ fontWeight: 600, marginBottom: 14, fontSize: 15 }}>
        {icon} {label}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {opts.map((opt) => {
          const active = profile[field] === opt;
          return (
            <button
              key={opt}
              onClick={() => setProfile((p) => ({ ...p, [field]: opt }))}
              style={{
                padding: "11px 26px",
                borderRadius: 12,
                border: `1px solid ${active ? "#7C3AED" : "var(--border)"}`,
                background: active
                  ? "linear-gradient(135deg,#7C3AED,#06B6D4)"
                  : "var(--surface2)",
                color: active ? "#fff" : "var(--text)",
                fontWeight: 600,
                fontSize: 14,
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "all 0.2s",
                boxShadow: active ? "0 0 18px rgba(124,58,237,.3)" : "none",
              }}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ProfileScreen({ profile, setProfile, onNext, onBack }) {
  const ready = profile.level && profile.time && profile.timeline;

  return (
    <div
      className="screen fade-up"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
        minHeight: "100vh",
      }}
    >
      <div style={{ width: "100%", maxWidth: 520 }}>
        <BackButton onClick={onBack} />

        <div style={{ marginBottom: 28 }}>
          <Logo size="sm" />
        </div>

        <div className="card" style={{ padding: "40px 36px" }}>
          <h2
            style={{
              fontFamily: "'Syne','Space Grotesk',sans-serif",
              fontWeight: 800,
              fontSize: 26,
              marginBottom: 6,
            }}
          >
            Tell us about yourself
          </h2>
          <p style={{ color: "var(--muted)", marginBottom: 36, fontSize: 14 }}>
            We'll personalize your roadmap based on your answers
          </p>

          {QUESTIONS.map((q) => (
            <OptionGroup
              key={q.field}
              question={q}
              profile={profile}
              setProfile={setProfile}
            />
          ))}

          <button
            className="btn-primary"
            onClick={onNext}
            disabled={!ready}
            style={{
              width: "100%",
              padding: 16,
              borderRadius: 14,
              fontSize: 16,
              marginTop: 4,
            }}
          >
            Next: Choose Your Roles →
          </button>
        </div>
      </div>
    </div>
  );
}
