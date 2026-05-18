# 🔥 PrepForge

> **Your Code-to-Career Journey Starts Here**

PrepForge is a fully-featured IT Career Prep Planner built with **React + Vite**. It generates personalized weekly skill roadmaps for 34 IT career paths, detects skill overlaps, tracks your progress, and saves everything to localStorage.

---

## 📁 Project Structure

```
prepforge/
├── index.html                  # HTML entry point
├── vite.config.js              # Vite configuration
├── package.json
└── src/
    ├── main.jsx                # React root mount
    ├── App.jsx                 # Root component + routing state
    ├── data/
    │   ├── roles.js            # All 34 IT roles with skills
    │   ├── skills.js           # Difficulty, hours, resource links
    │   └── planBuilder.js      # Roadmap generation logic
    ├── hooks/
    │   └── useLocalStorage.js  # Persistent state hook
    ├── components/
    │   └── UI.jsx              # Reusable UI: Logo, Badge, ProgressBar, etc.
    ├── screens/
    │   ├── WelcomeScreen.jsx   # Hero / landing
    │   ├── ProfileScreen.jsx   # Level + time + timeline setup
    │   ├── RolesScreen.jsx     # 34 role cards, multi-select
    │   ├── RoadmapScreen.jsx   # Weekly skill plan with checkboxes
    │   └── DashboardScreen.jsx # Stats, progress bar, finish date
    └── styles/
        └── global.css          # CSS variables, animations, utilities
```

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# → http://localhost:5173
```

### Build for production
```bash
npm run build
npm run preview
```

---

## ✨ Features

| Feature | Details |
|---|---|
| **34 Career Paths** | Frontend, Backend, AI/ML, DevOps, Cybersecurity, and more |
| **Overlap Detection** | Shared skills across roles highlighted with ⚡ badge |
| **Level Adaptation** | Beginner / Intermediate / Advanced filters skill list |
| **Weekly Roadmap** | Skills distributed evenly across your chosen timeline |
| **Progress Tracking** | Checkbox each skill; progress bar updates live |
| **Finish Date** | Calculated from today + daily hours + total hours per skill |
| **LocalStorage** | All state persists across page refreshes |
| **Dark / Light Mode** | Toggle any time; preference saved |
| **Responsive** | Mobile-first layout, works on all screen sizes |

---

## 🎨 Design

- **Primary**: Deep Purple `#7C3AED`
- **Accent**: Cyan `#06B6D4`
- **Dark bg**: `#0F0F1A` · **Dark cards**: `#1A1A2E`
- **Light bg**: `#F5F3FF` · **Light cards**: `#FFFFFF`
- **Fonts**: Syne (headings) + DM Sans (body)

---

## 🛠️ Tech Stack

- React 18
- Vite 5
- Vanilla CSS (no Tailwind needed — fully custom design system)
- localStorage for persistence
