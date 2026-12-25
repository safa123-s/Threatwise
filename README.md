# ThreatWise — Frontend Prototype

A clean, beginner-friendly **React.js + Vite + plain CSS** frontend for the **ThreatWise** cybersecurity awareness platform.

> **Current Scope:** Frontend UI, navigation, responsive layout, and sample preview state for all **11 pages**.  
> **Intentionally NOT implemented yet:** Actual game mechanics/questions, threat detection analysis logic (message/URL/QR), and the Python Flask + MySQL backend.

## Quick Start

```bash
cd frontend
npm install
npm run dev
```

Then open the local URL shown in the terminal (default: `http://localhost:5173`).

To create a production build:

```bash
cd frontend
npm run build
```

## Included Pages (All 11)

| # | Page | Route | Notes |
|---|---|---|---|
| 1 | Home | `/` | Overview, two pillars, age categories, CTAs |
| 2 | Login | `/login` | Auth form UI (in-memory demo login) |
| 3 | Signup | `/signup` | Registration UI with Age Group selector |
| 4 | Dashboard | `/dashboard` | Sample points, daily lives (5/day), progress, quick links |
| 5 | Games | `/games` | Age-based games catalog with preview switcher |
| 6 | Levels | `/levels`, `/games/:gameId/levels` | Completed, Unlocked, and Locked sequential levels |
| 7 | Gameplay | `/gameplay`, `/gameplay/:gameId/:levelNumber` | **Placeholder UI shell only** (no game logic) |
| 8 | Results | `/results`, `/results/:gameId/:levelNumber` | Sample results, earned points, unlock banner |
| 9 | Points | `/points` | Total points & game-wise breakdown (0 pts for detector) |
| 10 | Threat Detector | `/threat-detector` | **UI only** for Message, URL & QR tabs + uncertainty notice |
| 11 | Profile | `/profile` | User details, age group switcher, preferences UI, sign out |

## Folder Structure

```
frontend/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── assets/          # Future images, icons, and game artwork
    ├── components/      # Navbar, Footer, LivesIndicator, Badges, Notices
    ├── context/         # AppContext.jsx (in-memory preview state)
    ├── games/           # Placeholder stubs for each age-group game style
    ├── pages/           # All 11 ThreatWise pages + their CSS files
    ├── services/        # mockData.js (sample UI data) & api.js (Flask endpoint stubs)
    ├── styles/          # variables.css (theme) & global.css (shared layout/UI)
    ├── App.jsx          # React Router routes
    └── main.jsx         # Entry point
```

## Next Steps for the Team

1. Finalize open decisions (age group labels, daily lives reset rule, shared vs. per-game lives).
2. Build game modules inside `frontend/src/games/`.
3. Build backend APIs in `backend/` (Flask) and tables in `database/schema.sql` (MySQL), then connect via `frontend/src/services/api.js`.
4. Implement Scam Message, Fake URL, and Fake QR Code detection logic on the backend and wire them to `ThreatDetector.jsx`.
