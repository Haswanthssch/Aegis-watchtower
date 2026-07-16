import { PlayCircle, PauseCircle, Route, Route as RouteIcon, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Chip, SeverityDot } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { MiniMap } from "@/components/widgets/mini-map";
import { GeminiSpark } from "@/components/ui/gemini-spark";
import { PageHeader } from "@/components/shell/page-header";

export default function TrackingPage() {
  return (
    <div className="space-y-4">
      <PageHeader
        title="Vehicle Tracking"
        subtitle="Reconstruct actual routes and predict next likely sightings on the campus mesh."
        actions={
          <>
            <Button variant="secondary" size="md">Export path</Button>
            <Button variant="primary" size="md"><Sparkles size={14} /> Predict next</Button>
          </>
        }
      />
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 xl:col-span-9">
          <Card className="!p-0 relative overflow-hidden">
            <MiniMap
              className="aspect-[16/10] w-full"
              route={[
                { x: 30, y: 220 },
                { x: 100, y: 200 },
                { x: 100, y: 155 },
                { x: 170, y: 155 },
                { x: 240, y: 155 },
                { x: 240, y: 110 },
              ]}
              predicted={[
                { x: 240, y: 110 },
                { x: 300, y: 80 },
                { x: 360, y: 50 },
              ]}
              pins={[
                { x: 30, y: 220, severity: "info" },
                { x: 100, y: 155, severity: "medium" },
                { x: 170, y: 155, severity: "medium" },
                { x: 240, y: 110, severity: "critical", live: true },
                { x: 360, y: 50, severity: "info" },
              ]}
            />

            {/* Floating control panel */}
            <div className="absolute top-4 left-4 rounded-2xl glass p-4 w-[300px]">
              <div className="text-[11px] uppercase tracking-widest text-ink-tertiary">
                Plate
              </div>
              <div className="mt-1 rounded-xl glass-soft h-10 px-3 flex items-center">
                <input
                  className="bg-transparent outline-none font-mono tracking-widest w-full"
                  defaultValue="AP39·XX·1234"
                />
              </div>
              <div className="mt-3 flex items-center gap-2">
                <Chip active>Last 60m</Chip>
                <Chip>6h</Chip>
                <Chip>24h</Chip>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="text-[11px] text-ink-secondary">Playback</div>
                <div className="flex items-center gap-1.5">
                  <Chip active>1x</Chip>
                  <Chip>2x</Chip>
                  <Chip>8x</Chip>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 text-[12.5px] p-2.5 rounded-lg bg-brand/10 border border-brand/30 text-brand-hi">
                <GeminiSpark size={12} />
                Predicted route enabled · 82% conf.
              </div>
            </div>

            {/* Timeline dock */}
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl glass px-4 py-3 flex items-center gap-3">
              <button className="text-ink-primary"><PauseCircle size={26} /></button>
              <div className="flex-1 relative h-8">
                <div className="absolute inset-y-3 left-0 right-0 rounded-full bg-white/[0.06]" />
                <div
                  className="absolute inset-y-3 left-0 rounded-full bg-brand-gradient"
                  style={{ width: "62%" }}
                />
                {[10, 24, 41, 62, 75, 88].map((p, i) => (
                  <div
                    key={i}
                    className="absolute top-1/2 -translate-y-1/2 h-3 w-3 rounded-full border-2 border-void"
                    style={{
                      left: `${p}%`,
                      background: i === 3 ? "#FF5D6C" : "#7AA9FF",
                      boxShadow: i === 3 ? "0 0 12px #FF5D6C" : "0 0 8px #7AA9FF",
                    }}
                  />
                ))}
              </div>
              <div className="font-mono text-[11px] text-ink-tertiary">21:54 → 22:14</div>
            </div>
          </Card>
        </div>

        <div className="col-span-12 xl:col-span-3">
          <Card className="!p-0 overflow-hidden">
            <div className="p-5">
              <div className="text-[11px] uppercase tracking-widest text-ink-tertiary flex items-center gap-2">
                <RouteIcon size={12} /> Sightings
              </div>
              <div className="text-[15px] font-medium mt-1">6 events</div>
            </div>
            <ul className="divide-y divide-white/[0.05]">
              {[
                { t: "21:54", cam: "PARK-N-12", spd: "22", sev: "info" as const },
                { t: "21:58", cam: "CORR-C2", spd: "31", sev: "info" as const },
                { t: "22:01", cam: "GATE-01-MAIN", spd: "58", sev: "medium" as const },
                { t: "22:03", cam: "GATE-01-MAIN", spd: "72", sev: "high" as const },
                { t: "22:04", cam: "GATE-01-MAIN", spd: "68", sev: "critical" as const },
                { t: "~22:16", cam: "GATE-05-WEST", spd: "?", sev: "info" as const, predicted: true },
              ].map((r, i) => (
                <li key={i} className="px-5 py-3 flex items-center gap-3 hover:bg-white/[0.02]">
                  <div className="h-10 w-14 rounded-md hairline bg-elev2 grid place-items-center">
                    <div className="text-[10px] font-mono text-ink-tertiary">{r.cam.split("-")[0]}</div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-ink-tertiary">{r.t}</span>
                      {r.predicted && (
                        <span className="text-[9px] uppercase tracking-widest text-brand-hi">Predicted</span>
                      )}
                    </div>
                    <div className="text-[12.5px] text-ink-primary font-mono mt-0.5 truncate">
                      {r.cam}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] font-mono text-ink-primary">{r.spd} km/h</div>
                    <SeverityDot level={r.sev} pulse={r.sev === "critical"} />
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
