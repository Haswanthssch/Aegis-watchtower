import { Grid2X2, Grid3X3, LayoutGrid, Search, Filter, Volume2, Maximize } from "lucide-react";
import { PageHeader } from "@/components/shell/page-header";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { CameraTile } from "@/components/widgets/camera-tile";
import { cameras } from "@/lib/mock-data";
import { Card } from "@/components/ui/card";

export default function LivePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Live Cameras"
        subtitle="Streaming AI analysis across 148 endpoints with sub-second inference."
        actions={
          <>
            <div className="hidden md:flex items-center rounded-lg glass-soft h-9 px-1">
              <button className="h-7 px-2 rounded-md text-ink-secondary hover:text-ink-primary">
                <Grid2X2 size={14} />
              </button>
              <button className="h-7 px-2 rounded-md bg-white/[0.06] text-ink-primary">
                <Grid3X3 size={14} />
              </button>
              <button className="h-7 px-2 rounded-md text-ink-secondary hover:text-ink-primary">
                <LayoutGrid size={14} />
              </button>
            </div>
            <Button variant="secondary" size="md">
              <Volume2 size={14} /> Sound
            </Button>
            <Button variant="secondary" size="md">
              <Maximize size={14} /> Fullscreen
            </Button>
          </>
        }
        chips={
          <>
            <div className="flex items-center gap-2 rounded-full glass-soft h-9 px-3 text-sm">
              <Search size={14} className="text-ink-tertiary" />
              <input
                className="bg-transparent outline-none placeholder:text-ink-tertiary w-56"
                placeholder="Search cameras, zones…"
              />
            </div>
            <Chip active>Perimeter</Chip>
            <Chip>Entries</Chip>
            <Chip>Critical Zones</Chip>
            <Chip>Parking</Chip>
            <div className="mx-2 h-5 w-px bg-white/10" />
            <Chip>
              <Filter size={12} /> More filters
            </Chip>
          </>
        }
      />

      {/* Legend */}
      <Card padding="sm" glass={false} className="!bg-white/[0.02] !p-3">
        <div className="flex items-center gap-2 text-xs">
          <span className="text-ink-tertiary uppercase tracking-widest text-[10px] mr-2">
            AI Overlays
          </span>
          <Chip active>Person</Chip>
          <Chip active>Vehicle</Chip>
          <Chip active>License Plate</Chip>
          <Chip>Motionless</Chip>
          <Chip severity="critical" active>
            Unknown
          </Chip>
          <div className="ml-auto text-[11px] text-ink-tertiary font-mono">
            Avg 43ms · Vertex AI · Firebase Realtime
          </div>
        </div>
      </Card>

      {/* Focused tile + sidebar */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 xl:col-span-8">
          <CameraTile
            id="SERVER-L2"
            zone="Server Room L2"
            latency={51}
            severity="critical"
            scene={1}
            className="!aspect-[16/9]"
            detections={[
              { x: 40, y: 30, w: 12, h: 45, label: "Person · Unknown", severity: "critical" },
              { x: 12, y: 20, w: 20, h: 55, label: "Object", severity: "info" },
            ]}
          />
          <div className="mt-3 flex items-center gap-2">
            <Chip active>Live</Chip>
            <Chip>1x</Chip>
            <Chip>2x</Chip>
            <Chip>4x</Chip>
            <div className="flex-1 mx-3 h-1 rounded-full bg-white/[0.06] overflow-hidden">
              <div className="h-full w-[86%] bg-brand-gradient" />
            </div>
            <span className="text-[11px] font-mono text-ink-tertiary">22:14:03</span>
          </div>
        </div>
        <div className="col-span-12 xl:col-span-4 space-y-3">
          <Card padding="sm">
            <div className="text-[11px] uppercase tracking-widest text-ink-tertiary mb-2">
              Live AI Detections
            </div>
            <ul className="space-y-2 text-[13px]">
              {[
                { t: "22:14:02", s: "critical", txt: "Unknown person entered restricted zone" },
                { t: "22:13:58", s: "info", txt: "Object detected · backpack" },
                { t: "22:13:41", s: "medium", txt: "Face embedding computed · low confidence" },
                { t: "22:13:25", s: "info", txt: "Motion above threshold" },
              ].map((d, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className="text-[10px] font-mono text-ink-tertiary pt-0.5 w-14 shrink-0">
                    {d.t}
                  </span>
                  <span
                    className="h-1.5 w-1.5 rounded-full mt-1.5 shrink-0"
                    style={{
                      background:
                        d.s === "critical"
                          ? "#FF5D6C"
                          : d.s === "medium"
                          ? "#F4C152"
                          : "#4F8BFF",
                    }}
                  />
                  <span className="text-ink-primary leading-snug">{d.txt}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card padding="sm">
            <div className="text-[11px] uppercase tracking-widest text-ink-tertiary mb-2">
              People in Frame
            </div>
            <div className="flex -space-x-2">
              {["#A31C", "PM", "RK"].map((n, i) => (
                <div
                  key={i}
                  className="h-9 w-9 rounded-full grid place-items-center text-[10px] font-mono border-2 border-elev1"
                  style={{
                    background: i === 0 ? "rgba(255,93,108,0.15)" : "#161E2E",
                    color: i === 0 ? "#FF5D6C" : "#E7ECF3",
                    borderColor: i === 0 ? "#FF5D6C" : "#111725",
                  }}
                >
                  {n}
                </div>
              ))}
            </div>
          </Card>
          <Card padding="sm">
            <div className="text-[11px] uppercase tracking-widest text-ink-tertiary mb-2">
              Related Cameras
            </div>
            <div className="grid grid-cols-3 gap-2">
              {cameras.slice(1, 7).map((c) => (
                <CameraTile
                  key={c.id}
                  id={c.id}
                  zone={c.zone}
                  latency={c.latency}
                  status={c.status}
                  scene={(cameras.indexOf(c) + 2) % 6}
                />
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {cameras.map((c, i) => (
          <CameraTile
            key={c.id}
            id={c.id}
            zone={c.zone}
            latency={c.latency}
            status={c.status}
            scene={i}
            detections={
              i === 2
                ? [{ x: 40, y: 30, w: 12, h: 45, label: "Person", severity: "info" }]
                : i === 6
                ? [{ x: 55, y: 40, w: 22, h: 22, label: "AP03·CJ·9921", severity: "medium" }]
                : i === 7
                ? [{ x: 35, y: 45, w: 12, h: 40, label: "Motionless · 6m", severity: "medium" }]
                : []
            }
          />
        ))}
      </div>
    </div>
  );
}
