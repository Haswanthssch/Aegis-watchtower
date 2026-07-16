# AI Sentinel — Web UI

Premium dark-theme UI for the AI Sentinel security intelligence platform.
Built with **Next.js 14** (App Router), **TypeScript**, **Tailwind CSS**, and
`lucide-react`. All graphics — maps, camera scenes, gauges, charts — are pure
SVG so the app runs entirely offline (no API keys needed).

## Pages

1. **Dashboard** — hero + threat gauge + AI daily brief, 8 KPI cards, AI Insights, Heat Map, 24h timeline, live incident feed, tabbed panel.
2. **Live Cameras** — focused player + AI detection stream + camera grid with overlays.
3. **Vehicle Intelligence** — plate search, filters, results table, re-ID gallery, speed timeline, route map.
4. **Person Intelligence** — authorization tiers, person profile drawer, cross-camera tracking.
5. **Face Search** — spotlight uploader, embedding shimmer, top-k match grid.
6. **Vehicle Tracking** — full-canvas map, floating controls, playback dock, sighting list.
7. **Incident Investigation** — case list, AI case summary with citations, timeline, evidence gallery, risk factors, recommended actions.
8. **AI Copilot** — Gemini-style conversation surface with tool-call chips and rich attachments.
9. **Analytics** — traffic area, incident stacked bars, threat donut, risk zones, heatmaps, small multiples.
10. **Settings** — camera fleet, integrations, retention, sticky save bar.

## Run

```powershell
cd web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Notes

- Design tokens live in `tailwind.config.ts` and `app/globals.css`.
- All mock data is in `lib/mock-data.ts`.
- The `MiniMap` component draws a stylized Google-Maps-like dark map in SVG,
  supporting pins, routes, predicted routes, and heat overlays. Swap it for
  the real Google Maps JS API later without changing any layout.
- The threat gauge, sparklines, area chart, donut, stacked bars, and calendar
  heatmap are all hand-rolled SVG — no chart library.
