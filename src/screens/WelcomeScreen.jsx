import React from "react";
import { Logo, ThemeToggle } from "../components/UI";

const FEATURES = [
  "🗂️ 34 Career Paths",
  "⚡ Overlap Detection",
  "📊 Progress Tracking",
  "🔗 Free Resources",
  "💾 Auto-Saved",
];

export default function WelcomeScreen({ dark, setDark, onStart }) {
  return (
    <div
      className="screen"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
        position: "relative",
        overflow: "hidden",
        minHeight: "100vh",
      }}
    >
      {/* Background orbs */}
      <div
        style={{
          position: "absolute", pointerEvents: "none",
          width: 700, height: 700, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(124,58,237,.22), transparent)",
          top: -220, left: -200,
          animation: "orb 10s ease-in-out infinite",
        }}
      />
      <div
        style={{
          position: "absolute", pointerEvents: "none",
          width: 500, height: 500, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(6,182,212,.14), transparent)",
          bottom: -120, right: -120,
          animation: "orb 14s ease-in-out infinite reverse",
        }}
      />

      <ThemeToggle dark={dark} setDark={setDark} />

      <div
        style={{
          textAlign: "center", zIndex: 1, maxWidth: 700, width: "100%",
        }}
      >
        {/* Logo badge */}
        <div
          className="fade-up"
          style={{
            display: "inline-flex", alignItems: "center", gap: 12,
            padding: "8px 22px 8px 10px",
            borderRadius: 40,
            background: "rgba(124,58,237,.1)",
            border: "1px solid rgba(124,58,237,.3)",
            marginBottom: 40,
          }}
        >
          <Logo size="sm" />
        </div>

        {/* Headline */}
        <h1
          className="fade-up fade-up-d1"
          style={{
            fontFamily: "'Syne','Space Grotesk',sans-serif",
            fontWeight: 800,
            fontSize: "clamp(36px,7vw,70px)",
            lineHeight: 1.08,
            marginBottom: 22,
          }}
        >
          Your Code-to-Career
          <br />
          <span className="grad-text">Journey Starts Here</span>
        </h1>

        {/* Sub-tagline */}
        <p
          className="fade-up fade-up-d2"
          style={{
            fontSize: 17,
            color: "var(--muted)",
            lineHeight: 1.75,
            maxWidth: 500,
            margin: "0 auto 44px",
          }}
        >
          Pick your dream IT role, get a skill roadmap tailored to your level,
          and track every milestone of your journey — all in one place.
        </p>

        {/* Feature pills */}
        <div
          className="fade-up fade-up-d3"
          style={{
            display: "flex", flexWrap: "wrap",
            justifyContent: "center", gap: 10,
            marginBottom: 52,
          }}
        >
          {FEATURES.map((f) => (
            <span
              key={f}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 20, padding: "7px 16px",
                fontSize: 13, color: "var(--muted)", fontWeight: 500,
              }}
            >
              {f}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className="fade-up fade-up-d4">
          <button
            className="btn-primary"
            onClick={onStart}
            style={{
              padding: "18px 60px",
              borderRadius: 18,
              fontSize: 18,
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              animation: "pulseGlow 3s ease-in-out infinite",
            }}
          >
            <span>Get Started</span>
            <span style={{ fontSize: 20 }}>→</span>
          </button>
        </div>

        <p
          className="fade-up fade-up-d5"
          style={{
            fontSize: 12, color: "var(--muted)",
            marginTop: 22, opacity: 0.65,
          }}
        >
          Free forever · No sign-up required · Progress saved locally
        </p>
      </div>
    </div>
  );
}
