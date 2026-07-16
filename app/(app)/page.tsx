import {
  AlertTriangle,
  ArrowUpRight,
  Camera,
  CarFront,
  Clock3,
  Eye,
  Fingerprint,
  Flame,
  Footprints,
  Gauge,
  KeyRound,
  Package,
  Sparkles,
  UserRoundX,
} from "lucide-react";
import { Card, CardHeader } from "@/components/ui/card";
import { Chip, SeverityDot, SeverityPill } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { GeminiSpark } from "@/components/ui/gemini-spark";
import { MetricCard } from "@/components/widgets/metric-card";
import { ThreatGauge } from "@/components/widgets/threat-gauge";
import { Sparkline } from "@/components/widgets/sparkline";
import { Donut } from "@/components/widgets/donut";
import { MiniMap } from "@/components/widgets/mini-map";
import { aiInsights, incidents, investigations, notifications } from "@/lib/mock-data";
import { cn, timeAgo } from "@/lib/utils";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Hero */}
      <Card className="relative overflow-hidden !p-0" hover={false}>
        <div className="absolute inset-0 opacity-70 pointer-events-none">
          <div className="absolute -inset-40 bg-brand-gradient-soft animate-drift" />
        </div>
        <div className="relative grid grid-cols-12 gap-6 p-6 lg:p-8 min-h-[220px] items-center">
          <div className="col-span-12 lg:col-span-4">
            <div className="text-xs uppercase tracking-widest text-ink-tertiary">
              Live Overview · {new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}
            </div>
            <h1 className="mt-2 font-display text-3xl lg:text-[34px] leading-tight font-semibold text-ink-primary">
              Good evening, <span className="gradient-text">Priya</span>.
            </h1>
            <p className="mt-3 text-[15px] text-ink-secondary max-w-md">
              2 elevated events since 18:00. No critical incidents unresolved.
              12 cameras streaming with sub-50ms latency.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Button variant="primary" size="md">
                <Sparkles size={14} />
                Ask AI Copilot
              </Button>
              <Button variant="secondary" size="md">
                <Eye size={14} />
                Open Live Wall
              </Button>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 grid place-items-center">
            <ThreatGauge value={62} delta={-8} />
          </div>

          <div className="col-span-12 lg:col-span-4">
            <div className="rounded-card glass p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <GeminiSpark size={16} />
                  <span className="text-[11px] uppercase tracking-widest text-ink-tertiary">
                    AI Daily Summary
                  </span>
                </div>
                <a className="text-xs text-brand-hi inline-flex items-center gap-1 hover:underline" href="#">
                  Read full brief <ArrowUpRight size={12} />
                </a>
              </div>
              <ul className="mt-4 space-y-3 text-[13.5px] text-ink-primary">
                <li className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 rounded-full bg-brand-hi shrink-0" />
                  <span>
                    <b className="text-ink-primary">Server Room L2</b> accessed 34% more than last week — most events after 20:00.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 rounded-full bg-brand-hi shrink-0" />
                  <span>
                    Recurring unknown face <span className="font-mono text-brand-hi">#A31C</span> observed at Gate 3 across 3 nights.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 rounded-full bg-brand-hi shrink-0" />
                  <span>
                    Plate <span className="font-mono text-ink-primary">AP39·XX·1234</span> matched watchlist at Main Gate — patrol dispatched.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Card>

      {/* KPI grid */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-6 xl:col-span-3">
          <MetricCard
            label="Active Cameras"
            value="142"
            suffix={<span className="text-ink-tertiary text-xl">/ 148</span>}
            icon={<Camera size={12} />}
            spark={[8, 12, 9, 14, 11, 13, 12, 14, 12, 15, 13, 14]}
            accent="#7AA9FF"
            delta={{ value: 0.7, positiveIsGood: true }}
            footer="6 offline · 2 degraded"
          />
        </div>
        <div className="col-span-12 md:col-span-6 xl:col-span-3">
          <MetricCard
            label="Active Alerts"
            value="18"
            icon={<AlertTriangle size={12} />}
            delta={{ value: 12, positiveIsGood: false }}
            spark={[3, 5, 4, 7, 6, 9, 8, 12, 10, 14, 13, 18]}
            accent="#FF8A4C"
            footer="3 critical"
          />
        </div>
        <div className="col-span-12 md:col-span-6 xl:col-span-3">
          <MetricCard
            label="Unknown Persons"
            value="7"
            icon={<UserRoundX size={12} />}
            delta={{ value: 4, positiveIsGood: false }}
            spark={[1, 2, 2, 3, 4, 3, 5, 6, 5, 6, 7, 7]}
            accent="#F4C152"
            footer={
              <div className="flex items-center gap-1">
                <div className="flex -space-x-1.5">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-5 w-5 rounded-full border border-elev1 bg-elev2 grid place-items-center text-[9px] font-mono text-ink-secondary"
                    >
                      {["A", "B", "C", "D"][i]}
                    </div>
                  ))}
                </div>
                <span>+3</span>
              </div>
            }
          />
        </div>
        <div className="col-span-12 md:col-span-6 xl:col-span-3">
          <MetricCard
            label="Motionless > 5m"
            value="2"
            icon={<Footprints size={12} />}
            spark={[0, 1, 1, 0, 2, 1, 3, 2, 2, 1, 2, 2]}
            accent="#F4C152"
            footer="Longest: 6m 12s"
          />
        </div>

        <div className="col-span-12 md:col-span-6 xl:col-span-3">
          <MetricCard
            label="Theft Alerts"
            value="1"
            icon={<Package size={12} />}
            spark={[0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 1]}
            accent="#FF5D6C"
            footer="Bay 4 · under review"
          />
        </div>
        <div className="col-span-12 md:col-span-6 xl:col-span-3">
          <MetricCard
            label="Overspeed Vehicles"
            value="4"
            icon={<CarFront size={12} />}
            spark={[1, 2, 1, 3, 2, 4, 3, 5, 4, 3, 4, 4]}
            accent="#FF8A4C"
            footer={
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded border border-white/10 text-ink-secondary">
                Top: AP39·XX·1234 · 72km/h
              </span>
            }
          />
        </div>
        <div className="col-span-12 md:col-span-6 xl:col-span-3">
          <MetricCard
            label="Unauth. Access"
            value="3"
            icon={<KeyRound size={12} />}
            spark={[1, 0, 2, 1, 2, 3, 2, 4, 3, 3, 3, 3]}
            accent="#FF5D6C"
            footer="Gate 3 · Server L2"
          />
        </div>
        <div className="col-span-12 md:col-span-6 xl:col-span-3">
          <Card hover>
            <CardHeader
              icon={<Gauge size={12} />}
              title="Camera Health"
              subtitle="Fleet status"
            />
            <div className="flex items-center gap-4">
              <Donut
                segments={[
                  { value: 142, color: "#5DD6A7" },
                  { value: 2, color: "#F4C152" },
                  { value: 4, color: "#FF5D6C" },
                ]}
              />
              <div className="space-y-1.5 text-[12px]">
                <Row dot="#5DD6A7" label="Healthy" value="142" />
                <Row dot="#F4C152" label="Degraded" value="2" />
                <Row dot="#FF5D6C" label="Offline" value="4" />
              </div>
            </div>
          </Card>
        </div>

        {/* AI Insights (wide) */}
        <div className="col-span-12 xl:col-span-6">
          <Card>
            <CardHeader
              icon={<Sparkles size={13} className="text-brand-hi" />}
              title="AI Insights"
              subtitle="Patterns detected across 24h"
              ai
              action={<Chip>Auto-refresh</Chip>}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {aiInsights.map((ins, i) => (
                <div
                  key={i}
                  className="rounded-xl glass-soft p-4 hover:border-white/15 transition-colors group"
                >
                  <div className="flex items-start gap-3">
                    <div className="h-7 w-7 rounded-lg bg-brand/10 border border-brand/25 grid place-items-center">
                      <Flame size={14} className="text-brand-hi" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-medium text-ink-primary leading-snug">
                        {ins.headline}
                      </div>
                      <div className="text-[12px] text-ink-tertiary mt-1 leading-relaxed">
                        {ins.body}
                      </div>
                      <div className="mt-3 flex gap-2">
                        <Chip active>Investigate</Chip>
                        <Chip>Dismiss</Chip>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Heatmap */}
        <div className="col-span-12 xl:col-span-6">
          <Card className="!p-0 overflow-hidden">
            <div className="p-6 pb-4 flex items-center justify-between">
              <div>
                <div className="text-[11px] uppercase tracking-widest text-ink-tertiary">
                  Heat Map
                </div>
                <div className="text-[15px] font-medium mt-1">Vizag HQ · People density</div>
              </div>
              <div className="flex items-center gap-1.5">
                <Chip active>People</Chip>
                <Chip>Vehicles</Chip>
                <Chip>Incidents</Chip>
              </div>
            </div>
            <div className="relative">
              <MiniMap
                heatmap
                pins={[
                  { x: 100, y: 80, severity: "critical", live: true },
                  { x: 240, y: 155, severity: "high" },
                  { x: 70, y: 210, severity: "medium" },
                  { x: 320, y: 60, severity: "info" },
                ]}
                className="aspect-[400/220]"
              />
            </div>
            <div className="p-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-ink-tertiary">
              <span className="font-mono">00:00</span>
              <div className="flex-1 mx-4 h-1 rounded-full bg-white/[0.06] overflow-hidden">
                <div className="h-full w-[78%] bg-brand-gradient" />
              </div>
              <span className="font-mono">Now · 22:14</span>
            </div>
          </Card>
        </div>
      </div>

      {/* Incident timeline */}
      <Card>
        <CardHeader
          icon={<Clock3 size={13} />}
          title="Incident Timeline"
          subtitle="Last 24 hours"
          action={
            <div className="flex gap-1.5">
              {(["Critical", "High", "Medium", "Low"] as const).map((s) => (
                <Chip
                  key={s}
                  severity={s.toLowerCase() as any}
                  active={s === "Critical" || s === "High"}
                >
                  {s}
                </Chip>
              ))}
            </div>
          }
        />
        <IncidentTimeline />
      </Card>

      {/* Split: Feed / tabs */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 xl:col-span-7">
          <Card className="!p-0 overflow-hidden">
            <div className="p-5 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] uppercase tracking-widest text-ink-tertiary">
                    Real-time Incident Feed
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] text-sev-low">
                    <SeverityDot level="low" size={5} pulse /> Realtime
                  </span>
                </div>
                <div className="text-[15px] font-medium mt-1">Streaming from 142 cameras</div>
              </div>
              <div className="flex gap-2">
                <Chip active>All</Chip>
                <Chip>Assigned to me</Chip>
              </div>
            </div>
            <ul className="divide-y divide-white/[0.05]">
              {incidents.map((inc, i) => (
                <li
                  key={inc.id}
                  className={cn(
                    "flex items-center gap-4 px-5 py-3.5 hover:bg-white/[0.02] group relative",
                    i === 0 && "shimmer"
                  )}
                >
                  <SeverityDot level={inc.severity} pulse={i === 0} />
                  <div className="h-11 w-16 rounded-md overflow-hidden hairline bg-elev2 shrink-0">
                    <ThumbScene index={i} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13.5px] text-ink-primary truncate">
                      {inc.title}
                    </div>
                    <div className="text-[11px] text-ink-tertiary truncate mt-0.5">
                      {inc.aiCaption}
                    </div>
                  </div>
                  <div className="hidden md:flex flex-col items-end text-right shrink-0">
                    <div className="text-[11px] font-mono text-ink-secondary">
                      {inc.camera}
                    </div>
                    <div className="text-[10px] text-ink-tertiary">
                      {timeAgo(inc.minutesAgo)}
                    </div>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1.5">
                    <Chip>View</Chip>
                    <Chip>Assign</Chip>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="col-span-12 xl:col-span-5">
          <Card className="!p-0 overflow-hidden">
            <div className="flex border-b border-white/[0.06] px-2 pt-2">
              {["Active Investigations", "Recent Activity", "Notifications"].map((t, i) => (
                <button
                  key={t}
                  className={cn(
                    "relative flex-1 text-[12.5px] font-medium py-3 transition-colors",
                    i === 0
                      ? "text-ink-primary"
                      : "text-ink-tertiary hover:text-ink-secondary"
                  )}
                >
                  {t}
                  {i === 0 && (
                    <span
                      className="absolute inset-x-3 bottom-0 h-[2px] rounded-t"
                      style={{ background: "linear-gradient(90deg,#4F8BFF,#8B5CF6,#22D3EE)" }}
                    />
                  )}
                </button>
              ))}
            </div>
            <ul className="divide-y divide-white/[0.05]">
              {investigations.map((c) => (
                <li key={c.id} className="p-4 flex items-start gap-3 hover:bg-white/[0.02]">
                  <SeverityDot level={c.severity} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono text-ink-tertiary">{c.id}</span>
                      <SeverityPill level={c.severity} label={c.status} />
                    </div>
                    <div className="text-[13.5px] text-ink-primary mt-1 truncate">{c.title}</div>
                    <div className="text-[11px] text-ink-tertiary mt-1">
                      Updated {timeAgo(c.updatedMin)}
                    </div>
                  </div>
                  <div className="flex -space-x-1.5">
                    {c.assignees.map((a) => (
                      <div
                        key={a}
                        className="h-6 w-6 rounded-full bg-elev2 border border-elev1 text-[9px] font-medium grid place-items-center text-ink-secondary"
                      >
                        {a}
                      </div>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-white/[0.06] p-3 flex items-center justify-between text-xs text-ink-tertiary">
              <div className="flex items-center gap-2">
                <Fingerprint size={12} />
                {notifications.length} recent notifications
              </div>
              <a className="text-brand-hi hover:underline" href="#">View all</a>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Row({ dot, label, value }: { dot: string; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="h-2 w-2 rounded-full shrink-0" style={{ background: dot }} />
      <span className="text-ink-secondary">{label}</span>
      <span className="ml-auto font-mono tabular-nums text-ink-primary">{value}</span>
    </div>
  );
}

function IncidentTimeline() {
  const events = [
    { at: 2, sev: "low" as const },
    { at: 4.5, sev: "info" as const },
    { at: 7, sev: "medium" as const },
    { at: 9, sev: "low" as const },
    { at: 11.5, sev: "info" as const },
    { at: 13, sev: "high" as const },
    { at: 15, sev: "medium" as const },
    { at: 17, sev: "medium" as const },
    { at: 18.5, sev: "high" as const },
    { at: 19.5, sev: "critical" as const },
    { at: 20, sev: "high" as const },
    { at: 21.5, sev: "medium" as const },
    { at: 22.2, sev: "critical" as const },
  ];
  const sevColor = {
    critical: "#FF5D6C",
    high: "#FF8A4C",
    medium: "#F4C152",
    low: "#5DD6A7",
    info: "#4F8BFF",
  };
  return (
    <div>
      <div className="relative h-16 rounded-xl bg-white/[0.02] hairline overflow-hidden">
        <div className="absolute inset-0 flex">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="flex-1 border-r border-white/[0.03] last:border-r-0" />
          ))}
        </div>
        {events.map((e, i) => (
          <div
            key={i}
            className="absolute top-1/2 -translate-y-1/2 h-8 w-1.5 rounded-full"
            style={{
              left: `${(e.at / 24) * 100}%`,
              background: sevColor[e.sev],
              boxShadow: `0 0 12px ${sevColor[e.sev]}`,
            }}
          />
        ))}
        {/* now indicator */}
        <div
          className="absolute inset-y-0 w-px bg-brand-hi"
          style={{ left: "92%", boxShadow: "0 0 8px #7AA9FF" }}
        />
      </div>
      <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-ink-tertiary">
        {[0, 4, 8, 12, 16, 20, 24].map((h) => (
          <span key={h}>{String(h).padStart(2, "0")}:00</span>
        ))}
      </div>
    </div>
  );
}

function ThumbScene({ index }: { index: number }) {
  const colors = ["#0F1526", "#111830", "#141B30"];
  return (
    <svg viewBox="0 0 60 40" className="w-full h-full block">
      <rect width="60" height="40" fill={colors[index % 3]} />
      <rect x="20" y="14" width="14" height="18" rx="2" fill="#1a2136" />
      <circle cx="27" cy="12" r="3" fill="#2a3253" />
      <rect x="0" y="30" width="60" height="10" fill="rgba(79,139,255,0.08)" />
    </svg>
  );
}
