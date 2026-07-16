# Aegis Sentinel — Web Console

<p align="left">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-14-000?logo=nextdotjs" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript&logoColor=fff" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind-3.4-38BDF8?logo=tailwindcss&logoColor=fff" />
  <img alt="React" src="https://img.shields.io/badge/React-18.3-149ECA?logo=react&logoColor=fff" />
  <img alt="license" src="https://img.shields.io/badge/license-MIT-blue" />
</p>

**Aegis Sentinel** is a premium, dark-themed **AI-powered surveillance & public-safety command center**. It fuses live CCTV, face & vehicle re-identification, cross-camera tracking, incident investigation, analytics, and a Gemini-style operator copilot into a single, calm, high-signal operator console.

The web app in this repo is a **fully offline, mock-data prototype** of the operator UI — every map, chart, gauge, and camera scene is hand-rolled SVG, so it runs with zero API keys and zero network calls. It's designed to slot straight onto a real video-analytics backend later without touching layout code.

---

## Vision

Modern surveillance rooms are drowning in feeds and starved of context. **Aegis Sentinel** flips the model:

- **AI is the first responder.** Cameras stream to detection models; operators see incidents, not pixels.
- **One glass, every signal.** Faces, plates, people flows, dwell time, tailgating, overspeeding, unattended objects, and watchlist hits all land in the same timeline.
- **The copilot writes the report.** Every incident gets an auto-generated caption, a case summary, cited evidence, risk factors, and recommended next actions.
- **Zero-friction operator UX.** Dark, glassy, keyboard-first, and readable at 3 a.m. Sub-50ms interactions, deliberate motion, no clutter.

---

## Feature Highlights

- **Threat Gauge & Daily AI Brief** — a single number that summarizes site-wide risk, plus a plain-English brief with citations.
- **Live Cameras** — focused player with AI detection overlays (bboxes, tracks, poses, plate reads) and a synchronized grid of the rest of the fleet.
- **Vehicle Intelligence** — plate search, filters, ANPR results table, re-identification gallery, speed timelines, and route maps.
- **Person Intelligence** — authorization tiers (authorized / unknown / flagged), person profile drawer, and cross-camera tracking with confidence scores.
- **Face Search** — spotlight uploader, embedding shimmer, top-k match grid across the archive.
- **Vehicle Tracking** — full-canvas map with playback dock, floating controls, sighting list, and predicted-route overlay.
- **Incident Investigation** — case list, AI-generated case summary with **citations to specific frames**, evidence gallery, timeline, risk factors, and recommended actions.
- **AI Copilot** — Gemini-style conversation surface with tool-call chips, attachments, and a shield glyph that pulses on new context.
- **Analytics** — traffic area chart, incident stacked bars, threat donut, risk-zone heatmaps, small multiples per camera.
- **Settings** — camera fleet health, integrations (SIEM, radio, PA), retention policy, and a sticky save bar.

### Detection categories modeled

Unauthorized access · Tailgating · Loitering · Motionless-person (>5m) · Unattended object / left luggage · Overspeed vehicle · Watchlist plate hit · Unknown face recurrence · Camera degradation.

---

## Pages

| # | Route | Purpose |
|---|-------|---------|
| 1 | `/` | Dashboard — hero, threat gauge, AI daily brief, 8 KPI cards, insights, heat map, 24h timeline, live incident feed. |
| 2 | `/live` | Live Cameras — focused player + AI detection stream + camera grid with overlays. |
| 3 | `/vehicles` | Vehicle Intelligence — plate search, filters, results table, re-ID gallery, speed timeline, route map. |
| 4 | `/people` | Person Intelligence — authorization tiers, person profile drawer, cross-camera tracking. |
| 5 | `/face-search` | Face Search — uploader, embedding shimmer, top-k match grid. |
| 6 | `/tracking` | Vehicle Tracking — full-canvas map, floating controls, playback dock, sighting list. |
| 7 | `/investigations` | Incident Investigation — case list, AI case summary with citations, timeline, evidence gallery. |
| 8 | `/copilot` | AI Copilot — Gemini-style conversation with tool-call chips and attachments. |
| 9 | `/analytics` | Analytics — traffic area, incident bars, threat donut, risk zones, small multiples. |
| 10 | `/settings` | Camera fleet, integrations, retention, sticky save bar. |

---

## Tech Stack

- **Framework:** Next.js 14 (App Router, RSC)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 3.4 with a custom dark design system (`tailwind.config.ts`, `app/globals.css`)
- **Icons:** `lucide-react`
- **Utilities:** `clsx`, `tailwind-merge`
- **Visualization:** hand-rolled SVG — threat gauge, sparklines, area/stacked/donut charts, calendar heatmap, and a stylized dark map (`MiniMap`) that mimics Google Maps and is drop-in replaceable with the real Maps JS API.

No chart library, no map SDK, no runtime data fetching — the entire UI runs from `lib/mock-data.ts`.

---

## Project Structure

```
web/
├── app/
│   ├── globals.css            # Design tokens & base styles
│   ├── layout.tsx             # Root layout (fonts, theme)
│   └── (app)/                 # Authenticated shell
│       ├── layout.tsx         # Left rail + top bar + page shell
│       ├── page.tsx           # Dashboard
│       ├── live/              # Live cameras
│       ├── vehicles/          # Vehicle intelligence
│       ├── people/            # Person intelligence
│       ├── face-search/       # Face search
│       ├── tracking/          # Vehicle tracking
│       ├── investigations/    # Incident investigation
│       ├── copilot/           # AI copilot
│       ├── analytics/         # Analytics
│       └── settings/          # Settings
├── components/
│   ├── shell/                 # LeftRail, TopBar, PageHeader
│   ├── ui/                    # Button, Card, Chip, GeminiSpark
│   └── widgets/               # MetricCard, ThreatGauge, Sparkline,
│                              # Donut, MiniMap, CameraTile
├── lib/
│   ├── mock-data.ts           # Cameras, incidents, vehicles, persons,
│   │                          # investigations, notifications, AI insights
│   └── utils.ts               # cn(), timeAgo(), formatters
├── tailwind.config.ts         # Design tokens
├── next.config.mjs
├── postcss.config.mjs
└── tsconfig.json
```

---

## Design System (short version)

- **Palette:** `void` background, layered `elev1`/`elev2` surfaces, glass panels with subtle inner glow.
- **Ink:** `ink-primary`, `ink-secondary`, `ink-tertiary` — three-tier text hierarchy tuned for OLED.
- **Brand:** dual-stop gradient (`brand-lo` → `brand-hi`) used sparingly for hero moments and gradient text.
- **Severity ramp:** `critical` red → `high` orange → `medium` amber → `low` teal → `info` blue, applied via `SeverityDot` / `SeverityPill`.
- **Radii:** `rounded-card` (18px) for surfaces, `rounded-xl` for controls.
- **Motion:** slow ambient `animate-drift` for the hero backdrop; deliberate, sub-200ms transitions everywhere else.
- **Typography:** display font for headings, system stack for body, monospace for plate/id/hash strings.

---

## Getting Started

```powershell
# From the repo root
cd web
npm install
npm run dev
```

Then open <http://localhost:3000>.

### Scripts

| Script | What it does |
|--------|--------------|
| `npm run dev` | Start Next.js dev server with HMR. |
| `npm run build` | Production build. |
| `npm start` | Serve the production build. |
| `npm run lint` | Lint with Next.js's ESLint config. |

### Requirements

- Node.js **18.18+** (or **20 LTS** recommended)
- npm 9+ (pnpm / yarn / bun also fine)

---

## Swapping Mocks for a Real Backend

Every page reads from `lib/mock-data.ts`. To wire a real API:

1. Replace the static exports with `async` functions that fetch your service (Next.js server components can `await` them directly).
2. Keep the same TypeScript shapes (`Incident`, `Severity`, `cameras[]`, `vehicles[]`, `persons[]`, `investigations[]`) so no page needs edits.
3. For live camera streams, replace `CameraTile`'s SVG scene with a `<video>` (HLS/WebRTC) — the overlay layer already exists.
4. For maps, replace `MiniMap`'s SVG canvas with a Google Maps / Mapbox / MapLibre layer. Pin, route, and heat props already match a real map API.

Suggested backend surface: an ANPR + face-embedding + object-tracking pipeline (e.g. YOLO / DeepStream / Frigate) publishing events over MQTT or Kafka, plus a REST/GraphQL gateway that this UI reads from.

---

## Roadmap

- [ ] Real HLS/WebRTC camera streaming with GPU-accelerated overlays
- [ ] Google Maps JS API integration behind the `MiniMap` interface
- [ ] Live incident feed over Server-Sent Events / WebSocket
- [ ] Auth (RBAC: operator, supervisor, auditor) + audit log
- [ ] Copilot backed by Gemini / an on-prem LLM with tool-calls to the evidence store
- [ ] Case export (PDF) with citations
- [ ] Mobile responder view for patrols
- [ ] Alarm routing (SIEM, radio, PA) from the Settings integrations panel

---

## Screenshots

_Add screenshots or a short screen recording of the dashboard, live cameras, and copilot here._

---

## Contributing

PRs welcome. For anything larger than a small fix, please open an issue first to discuss the change.

1. Fork and branch from `main`.
2. `npm install && npm run dev`.
3. Keep components typed, mock data centralized in `lib/mock-data.ts`, and follow the existing dark-theme tokens.
4. `npm run lint` before pushing.

---

## License

MIT © Aegis Sentinel contributors.
