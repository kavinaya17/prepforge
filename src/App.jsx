import React from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { buildPlan } from "./data/planBuilder";
import { HOURS, HPD_MAP } from "./data/skills";
import { ROLES } from "./data/roles";
import "./styles/global.css";

import WelcomeScreen   from "./screens/WelcomeScreen";
import ProfileScreen   from "./screens/ProfileScreen";
import RolesScreen     from "./screens/RolesScreen";
import RoadmapScreen   from "./screens/RoadmapScreen";
import DashboardScreen from "./screens/DashboardScreen";

const LS_KEYS = {
  dark:     "pf_dark",
  screen:   "pf_screen",
  profile:  "pf_profile",
  selected: "pf_selected",
  checked:  "pf_checked",
  plan:     "pf_plan",
};

export default function App() {
  const [dark,     setDark]     = useLocalStorage(LS_KEYS.dark,     true);
  const [screen,   setScreen]   = useLocalStorage(LS_KEYS.screen,   "welcome");
  const [profile,  setProfile]  = useLocalStorage(LS_KEYS.profile,  { level: "", time: "", timeline: "" });
  const [selected, setSelected] = useLocalStorage(LS_KEYS.selected, []);
  const [checked,  setChecked]  = useLocalStorage(LS_KEYS.checked,  {});
  const [plan,     setPlan]     = useLocalStorage(LS_KEYS.plan,      []);

  /* ── Derived stats ── */
  const totalSkills = plan.flatMap((w) => w.skills).length;
  const doneCount   = Object.values(checked).filter(Boolean).length;
  const pct         = totalSkills ? Math.round((doneCount / totalSkills) * 100) : 0;

  const finishDate = () => {
    const hpd   = HPD_MAP[profile.time] || 2;
    const hrs   = HOURS[profile.level] || HOURS.Beginner;
    const totalH = plan
      .flatMap((w) => w.skills)
      .reduce((acc, s) => acc + (hrs[s.diff] || 10), 0);
    const days = Math.ceil(totalH / hpd);
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toLocaleDateString("en-US", {
      month: "short", day: "numeric", year: "numeric",
    });
  };

  /* ── Actions ── */
  const generate = () => {
    const roles = ROLES.filter((r) => selected.includes(r.id));
    setPlan(buildPlan(roles, profile.level, profile.timeline));
    setScreen("roadmap");
  };

  const reset = () => {
    setScreen("welcome");
    setProfile({ level: "", time: "", timeline: "" });
    setSelected([]);
    setChecked({});
    setPlan([]);
    Object.values(LS_KEYS).forEach((k) => localStorage.removeItem(k));
    setDark(true);
  };

  return (
    <div
      className={dark ? "" : "light"}
      style={{ background: "var(--bg)", minHeight: "100vh", color: "var(--text)" }}
    >
      {screen === "welcome" && (
        <WelcomeScreen
          dark={dark}
          setDark={setDark}
          onStart={() => setScreen("profile")}
        />
      )}

      {screen === "profile" && (
        <ProfileScreen
          profile={profile}
          setProfile={setProfile}
          onNext={() => setScreen("roles")}
          onBack={() => setScreen("welcome")}
        />
      )}

      {screen === "roles" && (
        <RolesScreen
          selected={selected}
          setSelected={setSelected}
          onGenerate={generate}
          onBack={() => setScreen("profile")}
        />
      )}

      {screen === "roadmap" && (
        <RoadmapScreen
          plan={plan}
          checked={checked}
          setChecked={setChecked}
          profile={profile}
          onDash={() => setScreen("dashboard")}
          onBack={() => setScreen("roles")}
          pct={pct}
          doneCount={doneCount}
          total={totalSkills}
        />
      )}

      {screen === "dashboard" && (
        <DashboardScreen
          pct={pct}
          doneCount={doneCount}
          total={totalSkills}
          finish={finishDate()}
          profile={profile}
          selected={selected}
          onRoadmap={() => setScreen("roadmap")}
          onReset={reset}
        />
      )}
    </div>
  );
}
