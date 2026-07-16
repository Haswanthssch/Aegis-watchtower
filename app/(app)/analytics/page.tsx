import { CalendarDays, Download, Sparkles } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/card";
import { Chip, SeverityDot } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shell/page-header";
import { AreaChart, Sparkline } from "@/components/widgets/sparkline";
import { CalendarHeatmap, Donut, StackedBars } from "@/components/widgets/donut";
import { MiniMap } from "@/components/widgets/mini-map";
import { GeminiSpark } from "@/components/ui/gemini-spark";

export default function AnalyticsPage() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const incidentBars = days.map((d, i) => ({
    label: d,
    critical: [1, 0, 2, 1, 3, 0, 1][i],
    high: [3, 2, 4, 3, 5, 2, 3][i],
    medium: [6, 5, 4, 7, 8, 4, 5][i],
    low: [8, 7, 9, 8, 10, 6, 7][i],
  }));

  const riskZones = [
    { label: "Server Room L2", score: 94, delta: 12 },
    { label: "Gate 3 East", score: 82, delta: 7 },
    { label: "Loading Bay 4", score: 71, delta: -3 },
    { label: "Corridor C2", score: 64, delta: 4 },
    { label: "Rooftop West", score: 41, delta: -6 },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        subtitle="Traffic, threats, and utilization across the entire camera mesh."
        actions={
          <>
            <Button variant="secondary" size="md"><CalendarDays size={14} /> Last 7 days</Button>
            <Button variant="secondary" size="md">Compare</Button>
            <Button variant="secondary" size="md"><Download size={14} /> Export</Button>
          </>
        }
        chips={
          <>
            <Chip active>All sites</Chip>
            <Chip>Vizag HQ</Chip>
            <Chip>Chennai DC</Chip>
            <Chip>Bengaluru R&D</Chip>
          </>
        }
      />

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 xl:col-span-8">
          <Card>
            <CardHeader
              icon={<Sparkles size={13} className="text-brand-hi" />}
              title="Traffic Volume"
              subtitle="Vehicles + persons across sites"
              ai
              action={<AIInsight text="Traffic is 18% above the 4-week average, driven by Zone B." />}
            />
            <AreaChart
              data={[22, 30, 34, 28, 42, 51, 48, 55, 62, 70, 66, 72, 80, 74, 79, 85, 82, 88, 76, 84, 91, 88, 94, 90]}
              color="#7AA9FF"
              height={220}
            />
          </Card>
        </div>
        <div className="col-span-12 xl:col-span-4">
          <Card>
            <CardHeader
              icon={<Sparkles size={13} className="text-brand-hi" />}
              title="Threat Distribution"
              subtitle="Week to date"
              ai
              action={<AIInsight text="Critical incidents up 3× in Server Room L2 vs. last week." />}
            />
            <div className="flex items-center gap-6">
              <Donut
                size={160}
                stroke={20}
                segments={[
                  { value: 8, color: "#FF5D6C" },
                  { value: 19, color: "#FF8A4C" },
                  { value: 41, color: "#F4C152" },
                  { value: 62, color: "#5DD6A7" },
                ]}
              />
              <ul className="flex-1 space-y-2 text-[13px]">
                <Legend dot="#FF5D6C" label="Critical" value="8" />
                <Legend dot="#FF8A4C" label="High" value="19" />
                <Legend dot="#F4C152" label="Medium" value="41" />
                <Legend dot="#5DD6A7" label="Low" value="62" />
              </ul>
            </div>
          </Card>
        </div>

        <div className="col-span-12 xl:col-span-8">
          <Card>
            <CardHeader
              icon={<Sparkles size={13} className="text-brand-hi" />}
              title="Security Incidents"
              subtitle="Stacked by severity · daily"
              ai
              action={<AIInsight text="Friday nights show 2.4× incident volume of weekday average." />}
            />
            <StackedBars data={incidentBars} height={220} />
          </Card>
        </div>
        <div className="col-span-12 xl:col-span-4">
          <Card>
            <CardHeader
              icon={<Sparkles size={13} className="text-brand-hi" />}
              title="Top Risk Zones"
              subtitle="Ranked by risk score"
              ai
              action={<AIInsight text="Server Room L2 dominates risk contribution this week." />}
            />
            <ul className="space-y-3">
              {riskZones.map((z, i) => (
                <li key={z.label} className="flex items-center gap-3">
                  <span className="w-4 text-[11px] font-mono text-ink-tertiary">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="text-ink-primary truncate">{z.label}</span>
                      <span className="font-mono tabular-nums text-brand-hi">{z.score}</span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                      <div className="h-full bg-brand-gradient" style={{ width: `${z.score}%` }} />
                    </div>
                  </div>
                  <span
                    className={`w-10 text-right text-[11px] font-mono tabular-nums ${
                      z.delta >= 0 ? "text-sev-critical" : "text-sev-low"
                    }`}
                  >
                    {z.delta >= 0 ? "+" : ""}{z.delta}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="col-span-12 xl:col-span-6">
          <Card>
            <CardHeader
              icon={<Sparkles size={13} className="text-brand-hi" />}
              title="Peak Activity"
              subtitle="7 × 24 heatmap"
              ai
              action={<AIInsight text="Peaks Wednesday 08:00 and Friday 22:00." />}
            />
            <CalendarHeatmap />
          </Card>
        </div>
        <div className="col-span-12 xl:col-span-6">
          <Card className="!p-0 overflow-hidden">
            <div className="p-6 pb-4 flex items-center justify-between">
              <div>
                <div className="text-[11px] uppercase tracking-widest text-ink-tertiary flex items-center gap-2">
                  <GeminiSpark size={12} /> Density Heatmap
                </div>
                <div className="text-[15px] font-medium mt-1">Vizag HQ · rolling 7-day</div>
              </div>
              <AIInsight text="North Quadrant density up 41% since the new dock opened." />
            </div>
            <MiniMap heatmap className="aspect-[400/240]" pins={[
              { x: 130, y: 120, severity: "critical" },
              { x: 290, y: 180, severity: "high" },
              { x: 70, y: 210, severity: "medium" },
            ]} />
          </Card>
        </div>

        <div className="col-span-12">
          <Card>
            <CardHeader
              icon={<Sparkles size={13} className="text-brand-hi" />}
              title="Camera Utilization"
              subtitle="Small multiples per camera group"
              ai
              action={<AIInsight text="Parking group under-utilized 22:00–06:00 — safe to lower resolution." />}
            />
            <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-4">
              {[
                { g: "Perimeter", v: [12, 22, 30, 26, 34, 40, 44, 41] },
                { g: "Entries", v: [18, 24, 32, 30, 42, 48, 50, 52] },
                { g: "Parking", v: [6, 8, 10, 8, 12, 15, 22, 18] },
                { g: "Server L2", v: [2, 3, 4, 8, 6, 5, 9, 12] },
                { g: "Corridors", v: [10, 12, 14, 15, 18, 20, 22, 20] },
                { g: "Rooftops", v: [1, 2, 2, 3, 4, 3, 5, 4] },
              ].map((c) => (
                <div key={c.g} className="rounded-xl glass-soft p-3">
                  <div className="text-[11px] text-ink-tertiary">{c.g}</div>
                  <div className="mt-1 text-[15px] font-display font-semibold tabular-nums">
                    {c.v[c.v.length - 1]}
                    <span className="text-[11px] text-ink-tertiary font-normal ml-1">events/h</span>
                  </div>
                  <Sparkline data={c.v} width={160} height={36} />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Legend({ dot, label, value }: { dot: string; label: string; value: string }) {
  return (
    <li className="flex items-center gap-2">
      <span className="h-2 w-2 rounded-full" style={{ background: dot }} />
      <span className="text-ink-secondary">{label}</span>
      <span className="ml-auto font-mono text-ink-primary tabular-nums">{value}</span>
    </li>
  );
}

function AIInsight({ text }: { text: string }) {
  return (
    <div className="max-w-[300px] hidden md:flex items-start gap-2 rounded-lg glass-soft p-2 text-[11px] text-ink-secondary leading-snug">
      <GeminiSpark size={12} className="mt-0.5 shrink-0" />
      <span className="italic">{text}</span>
    </div>
  );
}
