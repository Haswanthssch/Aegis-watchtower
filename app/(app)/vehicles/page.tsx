import { Car, Gauge, TrendingUp, ShieldAlert, Search, Download, Flag } from "lucide-react";
import { PageHeader } from "@/components/shell/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { Chip, SeverityDot, SeverityPill } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { MetricCard } from "@/components/widgets/metric-card";
import { MiniMap } from "@/components/widgets/mini-map";
import { AreaChart } from "@/components/widgets/sparkline";
import { GeminiSpark } from "@/components/ui/gemini-spark";
import { vehicles } from "@/lib/mock-data";

export default function VehiclesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Vehicle Intelligence"
        subtitle="Plate recognition, re-identification, and route reconstruction across the camera mesh."
        actions={
          <>
            <Button variant="secondary" size="md">
              <Download size={14} /> Export
            </Button>
            <Button variant="primary" size="md">
              <Flag size={14} /> New watchlist
            </Button>
          </>
        }
      />

      {/* KPI strip */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-6 xl:col-span-3">
          <MetricCard label="Vehicles Today" value="1,284" icon={<Car size={12} />} spark={[40, 55, 62, 70, 66, 72, 80, 74, 79, 85, 82, 88]} delta={{ value: 6, positiveIsGood: true }} accent="#7AA9FF" />
        </div>
        <div className="col-span-12 md:col-span-6 xl:col-span-3">
          <MetricCard label="Unique Plates" value="946" icon={<ShieldAlert size={12} />} spark={[30, 32, 38, 40, 45, 42, 48, 51, 49, 52, 55, 58]} accent="#B491FF" />
        </div>
        <div className="col-span-12 md:col-span-6 xl:col-span-3">
          <MetricCard label="Overspeed Events" value="4" icon={<Gauge size={12} />} delta={{ value: 33, positiveIsGood: false }} spark={[1, 2, 1, 3, 2, 4, 3, 5, 4, 3, 4, 4]} accent="#FF8A4C" />
        </div>
        <div className="col-span-12 md:col-span-6 xl:col-span-3">
          <MetricCard label="Watchlist Hits" value="2" icon={<TrendingUp size={12} />} spark={[0, 0, 1, 0, 1, 1, 0, 1, 1, 2, 1, 2]} accent="#FF5D6C" delta={{ value: 100, positiveIsGood: false }} />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4">
        {/* Filters */}
        <div className="col-span-12 lg:col-span-3">
          <Card padding="md">
            <div className="text-[11px] uppercase tracking-widest text-ink-tertiary mb-3">
              Plate Search
            </div>
            <div className="rounded-xl glass-soft p-3 flex items-center gap-2">
              <Search size={14} className="text-ink-tertiary" />
              <input
                className="bg-transparent outline-none font-mono tracking-widest text-[15px] placeholder:text-ink-tertiary w-full"
                placeholder="AP · XX · 0000"
                defaultValue="AP39·XX·1234"
              />
            </div>

            <FilterGroup title="Time range">
              <Chip active>Last 24h</Chip>
              <Chip>7d</Chip>
              <Chip>30d</Chip>
              <Chip>Custom</Chip>
            </FilterGroup>
            <FilterGroup title="Zone">
              <Chip active>All</Chip>
              <Chip>Perimeter</Chip>
              <Chip>Parking</Chip>
              <Chip>Gate 1</Chip>
              <Chip>Gate 3</Chip>
            </FilterGroup>
            <FilterGroup title="Color">
              <ColorChip color="#E7ECF3" name="White" />
              <ColorChip color="#8B95A8" name="Silver" />
              <ColorChip color="#1a2136" name="Black" />
              <ColorChip color="#FF5D6C" name="Red" />
              <ColorChip color="#4F8BFF" name="Blue" />
            </FilterGroup>
            <FilterGroup title="Speed">
              <Chip>Any</Chip>
              <Chip active>&gt; 40 km/h</Chip>
              <Chip>&gt; 60 km/h</Chip>
            </FilterGroup>
            <div className="mt-4 rounded-xl glass-soft p-3 flex items-center gap-3">
              <input type="checkbox" defaultChecked className="accent-brand" />
              <div className="text-[13px]">
                <div className="text-ink-primary font-medium">Add to Watchlist</div>
                <div className="text-[11px] text-ink-tertiary">Notify on any future sighting</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Results */}
        <div className="col-span-12 lg:col-span-9">
          <Card className="!p-0 overflow-hidden">
            <div className="p-5 flex items-center justify-between">
              <div>
                <div className="text-[11px] uppercase tracking-widest text-ink-tertiary">
                  Sightings
                </div>
                <div className="text-[15px] font-medium mt-1">{vehicles.length} plates matched · last 24h</div>
              </div>
              <div className="flex gap-2">
                <Chip active>All</Chip>
                <Chip>Overspeed</Chip>
                <Chip>Watchlisted</Chip>
              </div>
            </div>
            <table className="w-full text-[13px]">
              <thead className="text-[10px] uppercase tracking-widest text-ink-tertiary">
                <tr className="border-t border-b border-white/[0.05]">
                  <th className="text-left px-5 py-2.5">Plate</th>
                  <th className="text-left px-3 py-2.5">Vehicle</th>
                  <th className="text-left px-3 py-2.5">Last Seen</th>
                  <th className="text-right px-3 py-2.5">Top km/h</th>
                  <th className="text-right px-3 py-2.5">Sightings</th>
                  <th className="text-right px-5 py-2.5">Risk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {vehicles.map((v, i) => (
                  <tr key={v.plate} className={`hover:bg-white/[0.02] ${i === 0 ? "bg-sev-critical/[0.03]" : ""}`}>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-14 rounded-md hairline bg-elev2 grid place-items-center">
                          <div className="text-[10px] font-mono text-ink-secondary">IN</div>
                        </div>
                        <span className="font-mono tabular-nums text-ink-primary text-[13.5px]">
                          {v.plate}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="text-ink-primary">{v.make} {v.model}</div>
                      <div className="text-[11px] text-ink-tertiary">{v.color}</div>
                    </td>
                    <td className="px-3 py-3 text-ink-secondary">GATE-01-MAIN · 11m ago</td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums text-ink-primary">{v.topKmh}</td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums text-ink-secondary">{v.seen}</td>
                    <td className="px-5 py-3 text-right"><SeverityPill level={v.risk} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          {/* Focused vehicle detail */}
          <div className="grid grid-cols-12 gap-4 mt-4">
            <div className="col-span-12 xl:col-span-7">
              <Card>
                <CardHeader
                  icon={<Car size={13} />}
                  title="AP39·XX·1234 · Hyundai Verna"
                  subtitle="Silver · 4-door · watchlist match"
                  action={<SeverityPill level="high" label="Watchlisted" />}
                />
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <StatBox label="OCR Confidence" value="98%" />
                  <StatBox label="Cameras Seen" value="7" />
                  <StatBox label="Top Speed" value="72 km/h" />
                </div>

                <div className="text-[11px] uppercase tracking-widest text-ink-tertiary mb-2">
                  Re-identification matches
                </div>
                <div className="grid grid-cols-6 gap-2 mb-6">
                  {[97, 95, 93, 89, 84, 78].map((sim) => (
                    <div key={sim} className="rounded-md hairline overflow-hidden bg-elev2">
                      <div className="aspect-square grid place-items-center">
                        <svg viewBox="0 0 40 40" className="w-full h-full">
                          <rect width="40" height="40" fill="#101526" />
                          <rect x="8" y="18" width="24" height="10" rx="2" fill="#1a2136" />
                          <rect x="12" y="14" width="16" height="6" rx="2" fill="#232c48" />
                        </svg>
                      </div>
                      <div className="text-center text-[10px] font-mono py-1 text-brand-hi">{sim}%</div>
                    </div>
                  ))}
                </div>

                <div className="text-[11px] uppercase tracking-widest text-ink-tertiary mb-2">
                  Speed timeline
                </div>
                <div className="rounded-xl glass-soft p-3">
                  <AreaChart data={[22, 28, 34, 40, 55, 62, 68, 72, 68, 60, 50, 42, 35, 30, 26]} color="#FF8A4C" height={140} />
                </div>
              </Card>
            </div>
            <div className="col-span-12 xl:col-span-5">
              <Card className="!p-0 overflow-hidden">
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] uppercase tracking-widest text-ink-tertiary">
                      Route
                    </div>
                    <div className="text-[15px] font-medium mt-1">Actual + predicted path</div>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-brand-hi">
                    <GeminiSpark size={12} /> Prediction 82% confidence
                  </div>
                </div>
                <MiniMap
                  route={[
                    { x: 40, y: 220 },
                    { x: 100, y: 200 },
                    { x: 100, y: 155 },
                    { x: 170, y: 155 },
                    { x: 240, y: 155 },
                  ]}
                  predicted={[
                    { x: 240, y: 155 },
                    { x: 320, y: 110 },
                    { x: 360, y: 80 },
                  ]}
                  pins={[
                    { x: 40, y: 220, severity: "info", label: "Start" },
                    { x: 100, y: 155, severity: "medium" },
                    { x: 240, y: 155, severity: "high", live: true },
                    { x: 360, y: 80, severity: "info" },
                  ]}
                  className="aspect-[400/260]"
                />
                <div className="p-4 space-y-2 border-t border-white/[0.06]">
                  {[
                    { t: "21:54", cam: "PARK-N-12", ev: "First seen" },
                    { t: "21:58", cam: "CORR-C2", ev: "Passing" },
                    { t: "22:03", cam: "GATE-01-MAIN", ev: "72 km/h", sev: "high" },
                    { t: "22:04", cam: "GATE-01-MAIN", ev: "Watchlist match", sev: "critical" },
                  ].map((r, i) => (
                    <div key={i} className="flex items-center gap-3 text-[12.5px]">
                      <span className="font-mono text-[11px] text-ink-tertiary w-10">{r.t}</span>
                      <span className="font-mono text-[11px] text-ink-secondary w-28 truncate">{r.cam}</span>
                      <span className="flex-1 text-ink-primary truncate">{r.ev}</span>
                      {r.sev && <SeverityDot level={r.sev as any} />}
                    </div>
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

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-4">
      <div className="text-[10px] uppercase tracking-widest text-ink-tertiary mb-2">
        {title}
      </div>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function ColorChip({ color, name }: { color: string; name: string }) {
  return (
    <Chip>
      <span className="h-2.5 w-2.5 rounded-full ring-1 ring-white/20" style={{ background: color }} />
      {name}
    </Chip>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl glass-soft p-3">
      <div className="text-[10px] uppercase tracking-widest text-ink-tertiary">{label}</div>
      <div className="text-[18px] font-display font-semibold text-ink-primary mt-1 tabular-nums">
        {value}
      </div>
    </div>
  );
}
