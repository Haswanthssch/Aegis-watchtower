import { Users, UserRoundX, ShieldCheck, Filter, Search, MapPin, Clock3, ScanFace } from "lucide-react";
import { PageHeader } from "@/components/shell/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { Chip, SeverityDot } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { MiniMap } from "@/components/widgets/mini-map";
import { GeminiSpark } from "@/components/ui/gemini-spark";
import { persons } from "@/lib/mock-data";
import { cn, timeAgo } from "@/lib/utils";

export default function PeoplePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Person Intelligence"
        subtitle="Face recognition, authorization checks, and cross-camera tracking with Gemini attire understanding."
        actions={
          <>
            <Button variant="secondary" size="md"><ScanFace size={14} /> Enroll</Button>
            <Button variant="primary" size="md"><ShieldCheck size={14} /> Authorize person</Button>
          </>
        }
        chips={
          <>
            <div className="flex items-center gap-2 rounded-full glass-soft h-9 px-3 text-sm">
              <Search size={14} className="text-ink-tertiary" />
              <input className="bg-transparent outline-none w-56 placeholder:text-ink-tertiary" placeholder="Search by name, ID, attire…" />
            </div>
            <Chip active>All</Chip>
            <Chip><ShieldCheck size={12} /> Authorized</Chip>
            <Chip severity="medium"><UserRoundX size={12} /> Unknown</Chip>
            <Chip severity="critical">Flagged</Chip>
            <div className="mx-2 h-5 w-px bg-white/10" />
            <Chip active>Blue shirt</Chip>
            <Chip>Backpack</Chip>
            <Chip>Cap</Chip>
            <Chip><Filter size={12} /> Attire (Gemini)</Chip>
          </>
        }
      />

      <div className="grid grid-cols-12 gap-4">
        {/* Grid */}
        <div className="col-span-12 xl:col-span-8">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {persons.map((p, i) => (
              <PersonCard key={p.id} p={p} highlighted={i === 2} />
            ))}
          </div>
        </div>

        {/* Profile drawer */}
        <div className="col-span-12 xl:col-span-4 space-y-4">
          <Card className="!p-0 overflow-hidden">
            <div className="p-5 flex items-start gap-4">
              <div
                className={cn(
                  "h-16 w-16 rounded-2xl grid place-items-center text-xs font-mono",
                  "bg-elev2 border border-sev-medium/50 text-sev-medium relative"
                )}
              >
                A31C
                <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-sev-medium ring-2 ring-elev1" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] uppercase tracking-widest text-ink-tertiary">Unknown</div>
                <div className="text-[18px] font-display font-semibold text-ink-primary mt-1">
                  Person <span className="font-mono text-brand-hi">#A31C</span>
                </div>
                <div className="text-xs text-ink-secondary mt-1">
                  Last seen · SERVER-L2 · 3m ago
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="text-[11px] text-ink-tertiary uppercase tracking-widest">Risk</div>
                  <div className="flex-1 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                    <div className="h-full w-[72%] bg-brand-gradient" />
                  </div>
                  <div className="text-[11px] font-mono text-brand-hi">72</div>
                </div>
              </div>
            </div>
            <div className="border-t border-white/[0.06] p-5">
              <div className="text-[11px] uppercase tracking-widest text-ink-tertiary mb-2 flex items-center gap-2">
                <GeminiSpark size={12} /> Face Recognition Matches
              </div>
              <ul className="space-y-2">
                {[
                  { label: "No enrolled match", pct: 0, muted: true },
                  { label: "Similar to Unknown #B7F0", pct: 41 },
                  { label: "Similar to Unknown #C09D", pct: 34 },
                ].map((m, i) => (
                  <li key={i} className="flex items-center gap-3 text-[13px]">
                    <div className={cn("h-6 w-6 rounded-md hairline bg-elev2 shrink-0", m.muted && "opacity-40")} />
                    <span className={cn("flex-1", m.muted ? "text-ink-tertiary italic" : "text-ink-primary")}>
                      {m.label}
                    </span>
                    {!m.muted && (
                      <>
                        <div className="w-16 h-1 rounded-full bg-white/[0.06] overflow-hidden">
                          <div className="h-full bg-brand-hi" style={{ width: `${m.pct}%` }} />
                        </div>
                        <span className="text-[11px] font-mono text-ink-secondary w-8 text-right">{m.pct}%</span>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          <Card>
            <CardHeader
              icon={<MapPin size={13} />}
              title="Cross-camera tracking"
              subtitle="4 sightings across 3 zones · last 60 min"
            />
            <MiniMap
              route={[
                { x: 60, y: 220 },
                { x: 120, y: 190 },
                { x: 170, y: 155 },
                { x: 240, y: 120 },
              ]}
              pins={[
                { x: 60, y: 220, severity: "info", label: "1" },
                { x: 170, y: 155, severity: "medium", label: "2" },
                { x: 240, y: 120, severity: "critical", live: true, label: "3" },
              ]}
              className="aspect-[400/260]"
            />
          </Card>

          <Card>
            <CardHeader icon={<Clock3 size={13} />} title="Face Gallery" subtitle="12 crops · sortable" />
            <div className="grid grid-cols-6 gap-2">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="aspect-square rounded-lg hairline bg-elev2 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-elev2 to-elev1" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function PersonCard({ p, highlighted }: { p: (typeof persons)[number]; highlighted?: boolean }) {
  const ring =
    p.status === "authorized"
      ? "border-brand/40"
      : p.status === "flagged"
      ? "border-sev-critical/60"
      : "border-sev-medium/50";
  const badge =
    p.status === "authorized"
      ? { label: "Authorized", color: "text-brand-hi bg-brand/10 border-brand/30" }
      : p.status === "flagged"
      ? { label: "Flagged", color: "text-sev-critical bg-sev-critical/10 border-sev-critical/40" }
      : { label: "Unknown", color: "text-sev-medium bg-sev-medium/10 border-sev-medium/40" };

  return (
    <Card
      hover
      padding="sm"
      className={cn("relative overflow-hidden", highlighted && "ring-1 ring-brand/40")}
    >
      <div
        className={cn(
          "aspect-square rounded-media hairline mb-3 overflow-hidden relative border",
          ring
        )}
      >
        <div className="w-full h-full bg-gradient-to-br from-elev2 to-void grid place-items-center">
          <svg viewBox="0 0 60 60" className="w-3/5 h-3/5">
            <circle cx="30" cy="24" r="10" fill="#2a3253" />
            <path d="M8,58 C10,42 20,36 30,36 C40,36 50,42 52,58 Z" fill="#1a2136" />
          </svg>
        </div>
        <span className={cn("absolute top-2 left-2 text-[10px] px-2 py-0.5 rounded-full border", badge.color)}>
          {badge.label}
        </span>
      </div>
      <div className="text-[13px] font-medium text-ink-primary truncate">
        {p.label}
      </div>
      <div className="text-[11px] text-ink-tertiary truncate mt-0.5">
        {p.role ?? "Unenrolled"}
      </div>
      <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-ink-secondary">
        <span className="truncate">{p.lastSeen}</span>
        <span>{timeAgo(p.minutesAgo)}</span>
      </div>
      <div className="mt-2 h-1 rounded-full bg-white/[0.06] overflow-hidden">
        <div
          className="h-full bg-brand-gradient"
          style={{ width: `${p.confidence}%` }}
        />
      </div>
    </Card>
  );
}
