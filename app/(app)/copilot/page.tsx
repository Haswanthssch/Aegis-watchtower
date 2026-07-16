import {
  Sparkles,
  Mic,
  Image as ImageIcon,
  SendHorizonal,
  Bookmark,
  History,
  Wrench,
  MapPin,
  Car,
  Users,
  FolderSearch,
  ArrowUpRight,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Chip, SeverityDot } from "@/components/ui/chip";
import { GeminiSpark } from "@/components/ui/gemini-spark";
import { MiniMap } from "@/components/widgets/mini-map";
import { cn } from "@/lib/utils";

const examplePrompts = [
  "Find everyone wearing a blue shirt.",
  "Show all unauthorized people today.",
  "Track vehicle AP39·XX·1234.",
  "Summarize today's incidents.",
  "Where was this person last seen?",
];

export default function CopilotPage() {
  return (
    <div className="relative -mx-6 lg:-mx-10 -my-8 min-h-[calc(100vh-4rem)] overflow-hidden">
      {/* Nebula background */}
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute -inset-40 bg-brand-gradient-soft animate-drift" />
      </div>
      <div className="relative flex h-[calc(100vh-4rem)]">
        {/* Conversation */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1 overflow-y-auto px-6 lg:px-16 py-10 space-y-6">
            {/* Empty state header */}
            <div className="text-center max-w-2xl mx-auto pt-6">
              <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 border border-brand/30 bg-brand/10 text-brand-hi text-xs">
                <GeminiSpark size={12} /> Sentinel Copilot · Powered by Gemini
              </div>
              <h1 className="mt-4 font-display text-4xl leading-tight font-semibold">
                Hello, <span className="gradient-text">Priya</span>. What should we look into?
              </h1>
              <p className="mt-3 text-sm text-ink-secondary">
                Ask in natural language. Sentinel searches cameras, faces, plates, and
                cases in real time and streams evidence back.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 justify-center">
                {examplePrompts.map((p) => (
                  <button
                    key={p}
                    className="rounded-full px-3 py-1.5 text-[13px] glass-soft hover:border-brand/40 hover:text-brand-hi transition-colors"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Sample stream */}
            <div className="max-w-3xl mx-auto space-y-6 pt-6">
              {/* User msg */}
              <div className="flex justify-end">
                <div className="max-w-[80%] rounded-2xl rounded-br-md px-4 py-2.5 border border-white/10 bg-white/[0.03] text-[14.5px] text-ink-primary">
                  Track vehicle AP39·XX·1234 over the last hour and predict where it goes next.
                </div>
              </div>

              {/* AI msg */}
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full grid place-items-center bg-void border border-brand/30 shrink-0">
                  <GeminiSpark size={16} />
                </div>
                <div className="flex-1 space-y-3 max-w-[85%]">
                  <div className="flex flex-wrap gap-1.5 text-[11px]">
                    <ToolChip icon={<Car size={10} />} label="Searched 12 cameras" />
                    <ToolChip icon={<Users size={10} />} label="Ran plate re-ID" />
                    <ToolChip icon={<MapPin size={10} />} label="Queried Firebase" />
                    <ToolChip icon={<Sparkles size={10} />} label="Predicted route" />
                  </div>

                  <div className="rounded-2xl glass p-4 text-[14.5px] leading-relaxed text-ink-primary">
                    Silver Hyundai Verna <b className="font-mono">AP39·XX·1234</b> matched
                    across <b>4 cameras</b> from <b>21:54</b> to <b>22:04</b>. It exceeded
                    the 30 km/h campus limit at <b>Main Gate</b> (72 km/h) and matched a
                    watchlist alert. Predicted next sighting: <b>GATE-05-WEST</b> in
                    ~2 minutes, 82% confidence.
                  </div>

                  {/* Rich attachment: map */}
                  <div className="rounded-2xl glass p-3">
                    <MiniMap
                      className="aspect-[400/200]"
                      route={[
                        { x: 30, y: 220 },
                        { x: 100, y: 200 },
                        { x: 100, y: 155 },
                        { x: 240, y: 155 },
                      ]}
                      predicted={[
                        { x: 240, y: 155 },
                        { x: 320, y: 100 },
                        { x: 370, y: 60 },
                      ]}
                      pins={[
                        { x: 240, y: 155, severity: "critical", live: true },
                        { x: 370, y: 60, severity: "info" },
                      ]}
                    />
                    <div className="mt-2 flex items-center justify-between text-[11px] text-ink-tertiary">
                      <span>Actual · Predicted</span>
                      <a className="text-brand-hi inline-flex items-center gap-1" href="#">
                        Open in Tracking <ArrowUpRight size={11} />
                      </a>
                    </div>
                  </div>

                  {/* Rich attachment: plate card */}
                  <div className="rounded-2xl glass p-4 flex items-center gap-4">
                    <div className="h-12 w-20 rounded-md hairline bg-elev2 grid place-items-center">
                      <span className="text-[10px] font-mono text-ink-secondary">IN</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-mono text-[15px] text-ink-primary">AP39·XX·1234</div>
                      <div className="text-[12px] text-ink-tertiary">Hyundai Verna · Silver · watchlist</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] uppercase tracking-widest text-ink-tertiary">Top</div>
                      <div className="font-mono text-[16px] text-sev-high">72 km/h</div>
                    </div>
                  </div>

                  <div className="text-[11px] text-ink-tertiary flex items-center gap-2">
                    Sources: <Citation n={1} label="GATE-01-MAIN" /> <Citation n={2} label="CORR-C2" /> <Citation n={3} label="PARK-N-12" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Composer */}
          <div className="px-6 lg:px-16 pb-8 pt-4">
            <div className="max-w-3xl mx-auto rounded-3xl glass p-3 shadow-elev">
              <div className="flex items-center gap-2 text-[11px] px-2 pb-2">
                <span className="text-ink-tertiary">Scope:</span>
                <Chip active>All cameras</Chip>
                <Chip>Last 24h</Chip>
                <span className="ml-auto text-ink-tertiary flex items-center gap-1.5">
                  <SeverityDot level="low" size={5} pulse /> Realtime
                </span>
              </div>
              <div className="flex items-end gap-2 px-2">
                <button className="h-10 w-10 rounded-xl glass-soft grid place-items-center text-ink-secondary hover:text-ink-primary">
                  <ImageIcon size={16} />
                </button>
                <button className="h-10 w-10 rounded-xl glass-soft grid place-items-center text-ink-secondary hover:text-ink-primary">
                  <Mic size={16} />
                </button>
                <textarea
                  rows={1}
                  className="flex-1 bg-transparent outline-none resize-none py-2.5 text-[15px] placeholder:text-ink-tertiary"
                  placeholder="Ask Sentinel anything about cameras, people, vehicles, incidents…"
                />
                <button className="h-10 px-4 rounded-xl bg-brand-gradient text-white text-sm font-medium inline-flex items-center gap-2 hover:brightness-110">
                  Send <SendHorizonal size={14} />
                </button>
              </div>
              <div className="flex items-center gap-1.5 mt-2 px-2 text-[11px] text-ink-tertiary">
                <span>Try</span>
                {["/track", "/summarize", "/find", "/compare", "/report"].map((s) => (
                  <span key={s} className="font-mono text-brand-hi/80">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <aside className="hidden xl:flex w-[320px] flex-col border-l border-white/[0.06] bg-void/40 backdrop-blur-xl">
          <div className="p-4">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-ink-tertiary">
              <History size={12} /> Threads
            </div>
            <ul className="mt-3 space-y-1">
              {[
                { t: "Track AP39·XX·1234", cur: true },
                { t: "Unauthorized at Server L2" },
                { t: "Blue shirt at Gate 3" },
                { t: "Weekend traffic summary" },
              ].map((r, i) => (
                <li
                  key={i}
                  className={cn(
                    "rounded-lg px-3 py-2 text-[13px] hover:bg-white/[0.04] cursor-pointer",
                    r.cur ? "bg-white/[0.05] text-ink-primary" : "text-ink-secondary"
                  )}
                >
                  {r.t}
                </li>
              ))}
            </ul>
          </div>
          <div className="p-4 border-t border-white/[0.06]">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-ink-tertiary">
              <Bookmark size={12} /> Saved answers
            </div>
            <ul className="mt-3 space-y-1 text-[13px] text-ink-secondary">
              <li className="rounded-lg px-3 py-2 hover:bg-white/[0.04] cursor-pointer">Daily brief · 05 Jul</li>
              <li className="rounded-lg px-3 py-2 hover:bg-white/[0.04] cursor-pointer">Weekly threat trends</li>
            </ul>
          </div>
          <div className="p-4 border-t border-white/[0.06] mt-auto">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-ink-tertiary">
              <Wrench size={12} /> Skills
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {[
                { icon: Car, label: "Vehicle" },
                { icon: Users, label: "Person" },
                { icon: FolderSearch, label: "Incident" },
                { icon: MapPin, label: "Map" },
              ].map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={i} className="rounded-lg glass-soft p-3 text-[12px] text-ink-secondary flex items-center gap-2">
                    <Icon size={12} className="text-brand-hi" />
                    {s.label}
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function ToolChip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 border border-white/10 bg-white/[0.04] text-ink-secondary">
      {icon}
      {label}
    </span>
  );
}

function Citation({ n, label }: { n: number; label: string }) {
  return (
    <span className="inline-flex items-center gap-1 text-brand-hi bg-brand/10 border border-brand/30 rounded px-1.5 py-0.5 font-mono">
      <sup>{n}</sup>
      {label}
    </span>
  );
}
