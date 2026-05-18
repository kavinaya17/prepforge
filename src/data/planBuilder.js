import { DIFFICULTY, getResource, WEEKS_MAP, HOURS, HPD_MAP } from "./skills";

/**
 * Builds a week-by-week study plan from selected roles + profile.
 */
export function buildPlan(roles, level, timeline) {
  const allSkills = roles.flatMap((r) => r.s);
  const counts = {};
  allSkills.forEach((s) => { counts[s] = (counts[s] || 0) + 1; });
  const unique = [...new Set(allSkills)];
  const filtered =
    level === "Advanced"
      ? unique.filter((s) => DIFFICULTY(s) !== "Easy")
      : level === "Intermediate"
      ? unique.filter((s) => s !== "HTML & CSS")
      : unique;
  const weeks   = WEEKS_MAP[timeline] || 12;
  const perWeek = Math.ceil(filtered.length / weeks);
  const plan = [];
  for (let w = 0; w < weeks; w++) {
    const batch = filtered.slice(w * perWeek, (w + 1) * perWeek);
    if (batch.length) {
      plan.push({
        week: w + 1,
        skills: batch.map((s) => ({
          name: s, diff: DIFFICULTY(s), overlap: counts[s] > 1, resource: getResource(s),
        })),
      });
    }
  }
  return plan;
}

/**
 * Calculates estimated finish date from today + study hours & days.
 */
export function calcFinishDate(plan, level, dailyKey) {
  const hpd    = HPD_MAP[dailyKey] || 2;
  const hrs    = HOURS[level] || HOURS.Beginner;
  const totalH = plan
    .flatMap((w) => w.skills)
    .reduce((acc, s) => acc + (hrs[s.diff] || 10), 0);
  const days = Math.ceil(totalH / hpd);
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
