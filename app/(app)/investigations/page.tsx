import {
  FolderSearch,
  Sparkles,
  MapPin,
  Clock3,
  Camera,
  StickyNote,
  Send,
  Paperclip,
  ArrowUpRight,
  RefreshCw,
  Download,
  UserPlus,
  X,
} from "lucide-react";
import { Card, CardHeader } from "@/components/ui/card";
import { Chip, SeverityDot, SeverityPill } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { GeminiSpark } from "@/components/ui/gemini-spark";
import { MiniMap } from "@/components/widgets/mini-map";
import { PageHeader } from "@/components/shell/page-header";
import { investigations } from "@/lib/mock-data";
import { cn, timeAgo } from "@/lib/utils";

export default function InvestigationsPage() {
  return (
    <div className="space-y-4">
      <PageHeader
        title="Incident Investigation"
        subtitle="Palantir-style case files with Gemini-authored summaries, evidence, and recommended actions."
        actions={
          <Button variant="primary" size="md">
            <FolderSearch size={14} /> New case
          </Button>
        }
      />

      <div className="grid grid-cols-12 gap-4">
        {/* Case list */}
        <div className="col-span-12 xl:col-span-3">
          <Card className="!p-0 overflow-hidden">
            <div className="p-4">
              <div className="text-[11px] uppercase tracking-widest text-ink-tertiary mb-2">
                Cases
              </div>
              <div className="rounded-xl glass-soft h-9 px-3 flex items-center text-sm text-ink-tertiary">
                Search cases…
              </div>
              <div className="mt-3 flex gap-1.5 flex-wrap">
                <Chip active>Open</Chip>
                <Chip>Review</Chip>
                <Chip>Closed</Chip>
              </div>
            </div>
            <ul className="divide-y divide-white/[0.05]">
              {investigations.map((c, i) => (
                <li
                  key={c.id}
                  className={cn(
                    "px-4 py-3 flex items-start gap-3 hover:bg-white/[0.02] cursor-pointer relative",
                    i === 0 && "bg-white/[0.03]"
                  )}
                >
                  {i === 0 && (
                    <span
                      className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full"
                      style={{
                        background: "linear-gradient(180deg,#4F8BFF,#8B5CF6,#22D3EE)",
                      }}
                    />
                  )}
                  <SeverityDot level={c.severity} pulse={i === 0} />
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-mono text-ink-tertiary">{c.id}</div>
                    <div className="text-[13px] text-ink-primary mt-0.5 truncate">
                      {c.title}
                    </div>
                    <div className="flex items-center gap-2 mt-1.5">
                      <SeverityPill level={c.severity} label={c.status} />
                      <span className="text-[10px] text-ink-tertiary">
                        {timeAgo(c.updatedMin)}
                      </span>
                    </div>
                  </div>
                  <div className="flex -space-x-1">
                    {c.assignees.map((a) => (
                      <div
                        key={a}
                        className="h-5 w-5 rounded-full bg-elev2 border border-elev1 text-[8px] font-medium grid place-items-center text-ink-secondary"
                      >
                        {a}
                      </div>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Case detail */}
        <div className="col-span-12 xl:col-span-9 space-y-4">
          {/* Header */}
          <Card>
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-ink-tertiary">CASE-2041</span>
                  <SeverityPill level="critical" label="Open · Critical" />
                </div>
                <h2 className="mt-2 font-display text-[22px] font-semibold">
                  After-hours access to Server Room L2
                </h2>
                <div className="mt-2 flex items-center gap-3 text-[12px] text-ink-tertiary">
                  <span>Created 22:04 · today</span>
                  <span>·</span>
                  <span>Updated 4m ago</span>
                  <span>·</span>
                  <div className="flex items-center gap-1">
                    Assignees
                    <div className="flex -space-x-1 ml-1">
                      {["PM", "RK"].map((a) => (
                        <div
                          key={a}
                          className="h-5 w-5 rounded-full bg-elev2 border border-elev1 text-[8px] font-medium grid place-items-center text-ink-secondary"
                        >
                          {a}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="secondary" size="md"><UserPlus size={14} /> Assign</Button>
                <Button variant="secondary" size="md"><Download size={14} /> Export PDF</Button>
                <Button variant="danger" size="md">Escalate</Button>
                <Button variant="ghost" size="md" aria-label="Close"><X size={14} /></Button>
              </div>
            </div>
            {/* Risk score */}
            <div className="mt-5 grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="rounded-xl glass-soft p-4 md:col-span-2">
                <div className="text-[11px] uppercase tracking-widest text-ink-tertiary">
                  Risk Score
                </div>
                <div className="mt-1 flex items-baseline gap-3">
                  <span className="font-display text-4xl font-semibold gradient-text tabular-nums">84</span>
                  <span className="text-xs text-sev-critical">+12 vs. baseline</span>
                </div>
                <div className="mt-3 space-y-2">
                  {[
                    { l: "Recency", v: 92 },
                    { l: "Recurrence", v: 71 },
                    { l: "Zone sensitivity", v: 96 },
                    { l: "Behavior", v: 68 },
                  ].map((f) => (
                    <div key={f.l} className="flex items-center gap-3 text-[12px]">
                      <span className="text-ink-secondary w-32 shrink-0">{f.l}</span>
                      <div className="flex-1 h-1 rounded-full bg-white/[0.06] overflow-hidden">
                        <div className="h-full bg-brand-gradient" style={{ width: `${f.v}%` }} />
                      </div>
                      <span className="font-mono text-[11px] text-ink-secondary w-8 text-right">{f.v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-xl glass-soft p-4">
                <div className="text-[11px] uppercase tracking-widest text-ink-tertiary flex items-center gap-2">
                  <GeminiSpark size={12} /> Confidence
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-3xl font-semibold text-ink-primary tabular-nums">94%</span>
                </div>
                <div className="mt-2 text-[11px] text-ink-tertiary">
                  Cross-validated across 3 cameras, 2 face matches, 1 badge log.
                </div>
              </div>
              <div className="rounded-xl glass-soft p-4">
                <div className="text-[11px] uppercase tracking-widest text-ink-tertiary">
                  Zones
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <Chip severity="critical" active>Server Room L2</Chip>
                  <Chip>Corridor C2</Chip>
                  <Chip>Gate 3 East</Chip>
                </div>
              </div>
            </div>
          </Card>

          {/* Two column */}
          <div className="grid grid-cols-12 gap-4">
            {/* Left: summary + timeline */}
            <div className="col-span-12 xl:col-span-7 space-y-4">
              <Card>
                <CardHeader
                  icon={<Sparkles size={13} className="text-brand-hi" />}
                  title="AI Case Summary"
                  subtitle="Gemini-authored · sources cited"
                  ai
                  action={<Button variant="ghost" size="sm"><RefreshCw size={12} /> Regenerate</Button>}
                />
                <div className="text-[14.5px] leading-relaxed text-ink-primary">
                  At <b>22:04</b>, an <b>unknown male</b><Citation n={1} /> approached
                  <b> SERVER-L2</b><Citation n={2} /> and tailgated through the badge
                  door immediately behind <b>R. Krishnan</b>. Face embedding produced
                  no enrolled match (confidence 71%). The same individual was observed
                  at <b>GATE-03-EAST</b> at 21:56<Citation n={3} /> and briefly
                  loitered in <b>Corridor C2</b> before entering. Pattern overlap with
                  <b> CASE-2038</b> (tailgating at Gate 3, 3 nights running) is
                  significant.
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  <Chip active>Tailgating</Chip>
                  <Chip active>After-hours</Chip>
                  <Chip severity="critical" active>Restricted zone</Chip>
                  <Chip>No enrollment</Chip>
                </div>
              </Card>

              <Card>
                <CardHeader
                  icon={<Clock3 size={13} />}
                  title="Timeline of Events"
                  subtitle="4 events · 3 cameras"
                />
                <ol className="relative pl-5 space-y-4 border-l border-white/[0.08]">
                  {[
                    { t: "21:56", cam: "GATE-03-EAST", ev: "Unknown male observed entering perimeter", sev: "medium" },
                    { t: "22:01", cam: "CORR-C2", ev: "Loitering near Server Room L2 corridor", sev: "medium" },
                    { t: "22:04", cam: "SERVER-L2", ev: "Tailgated through badge door", sev: "critical" },
                    { t: "22:06", cam: "SERVER-L2", ev: "Interacted with rack A2 · Gemini flagged", sev: "critical" },
                  ].map((e, i) => (
                    <li key={i} className="relative">
                      <span
                        className="absolute -left-[26px] top-1 h-3 w-3 rounded-full ring-4 ring-void"
                        style={{
                          background:
                            e.sev === "critical" ? "#FF5D6C" : "#F4C152",
                          boxShadow: `0 0 10px ${e.sev === "critical" ? "#FF5D6C" : "#F4C152"}`,
                        }}
                      />
                      <div className="flex items-center gap-2 text-[11px] font-mono text-ink-tertiary">
                        <span>{e.t}</span>
                        <span>·</span>
                        <span>{e.cam}</span>
                      </div>
                      <div className="text-[13.5px] text-ink-primary mt-0.5">{e.ev}</div>
                      <div className="mt-2 flex gap-2">
                        <div className="h-16 w-24 rounded-md hairline bg-elev2" />
                        <a className="text-[11px] text-brand-hi inline-flex items-center gap-1 self-end" href="#">
                          Open in Live <ArrowUpRight size={11} />
                        </a>
                      </div>
                    </li>
                  ))}
                </ol>
              </Card>

              <Card>
                <CardHeader icon={<StickyNote size={13} />} title="Investigation Notes" subtitle="Collaborative · Ctrl+/ for commands" action={<Button variant="ghost" size="sm">Summarize with AI</Button>} />
                <div className="rounded-xl glass-soft p-4 text-[13.5px] text-ink-secondary space-y-2 min-h-[120px]">
                  <p><span className="text-brand-hi">@PM</span> patrol dispatched — ETA 3 min.</p>
                  <p><span className="text-brand-hi">@RK</span> please pull badge log for 21:50–22:10 and cross-check with Gate 3 sightings.</p>
                </div>
                <div className="mt-3 flex items-center gap-2 rounded-xl glass-soft h-11 px-3">
                  <Paperclip size={14} className="text-ink-tertiary" />
                  <input className="bg-transparent outline-none flex-1 text-sm placeholder:text-ink-tertiary" placeholder="Add note · @mention · /command" />
                  <Button variant="primary" size="sm"><Send size={12} /> Post</Button>
                </div>
              </Card>
            </div>

            {/* Right: evidence + map + actions */}
            <div className="col-span-12 xl:col-span-5 space-y-4">
              <Card>
                <CardHeader icon={<Camera size={13} />} title="Evidence Gallery" subtitle="6 snapshots · 2 pinned" />
                <div className="grid grid-cols-3 gap-2">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className={cn("rounded-md hairline overflow-hidden aspect-[4/3] bg-elev2 relative", i < 2 && "gradient-border")}>
                      <div className="w-full h-full bg-gradient-to-br from-elev2 to-void" />
                      {i < 2 && (
                        <div className="absolute top-1 right-1 text-[9px] font-mono text-brand-hi bg-black/60 px-1 rounded">
                          PIN
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <CardHeader icon={<MapPin size={13} />} title="Location History" subtitle="Path across 3 zones" />
                <MiniMap
                  className="aspect-[400/240]"
                  route={[
                    { x: 60, y: 220 },
                    { x: 120, y: 160 },
                    { x: 200, y: 130 },
                    { x: 240, y: 100 },
                  ]}
                  pins={[
                    { x: 60, y: 220, severity: "medium", label: "1" },
                    { x: 120, y: 160, severity: "medium", label: "2" },
                    { x: 240, y: 100, severity: "critical", label: "3", live: true },
                  ]}
                />
              </Card>

              <Card>
                <CardHeader
                  icon={<Sparkles size={13} className="text-brand-hi" />}
                  title="Recommended Actions"
                  subtitle="Gemini · executable"
                  ai
                />
                <div className="space-y-2">
                  {[
                    { l: "Dispatch patrol to Server Room L2", pri: "critical" as const },
                    { l: "Lock Gate 3 East for 30 min", pri: "high" as const },
                    { l: "Notify shift supervisor", pri: "medium" as const },
                    { l: "Enroll face #A31C as watchlist", pri: "medium" as const },
                  ].map((a, i) => (
                    <button
                      key={i}
                      className="w-full flex items-center gap-3 text-left rounded-xl glass-soft p-3 hover:border-white/15 transition-colors"
                    >
                      <SeverityDot level={a.pri} />
                      <span className="flex-1 text-[13.5px] text-ink-primary">{a.l}</span>
                      <span className="text-[11px] text-brand-hi inline-flex items-center gap-1">
                        Execute <ArrowUpRight size={11} />
                      </span>
                    </button>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Citation({ n }: { n: number }) {
  return (
    <sup className="ml-0.5 text-[10px] font-mono text-brand-hi bg-brand/10 border border-brand/30 rounded px-1 py-px cursor-help">
      {n}
    </sup>
  );
}
