import { ScanFace, Upload, Camera as CamIcon, Clock3, Star, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/shell/page-header";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { GeminiSpark } from "@/components/ui/gemini-spark";

export default function FaceSearchPage() {
  const matches = [92, 88, 84, 81, 78, 74, 71, 68];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Face Search"
        subtitle="Upload a face or capture from a live camera. Sentinel searches embeddings across all sightings in milliseconds."
      />

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-3">
          <Card padding="md">
            <div className="text-[11px] uppercase tracking-widest text-ink-tertiary mb-3">
              Recent searches
            </div>
            <ul className="space-y-2 text-[13px]">
              {["Blue shirt · Gate 3", "Cap · Loading Bay", "Unknown #A31C", "R. Krishnan"].map((r, i) => (
                <li key={i} className="flex items-center gap-2.5 rounded-lg hover:bg-white/[0.03] px-2 py-2 cursor-pointer">
                  <Clock3 size={12} className="text-ink-tertiary" />
                  <span className="text-ink-secondary truncate">{r}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 text-[11px] uppercase tracking-widest text-ink-tertiary mb-3">
              Saved queries
            </div>
            <ul className="space-y-2 text-[13px]">
              {["Watchlist · Nightly", "Unknown at Gate 3"].map((r, i) => (
                <li key={i} className="flex items-center gap-2.5 rounded-lg hover:bg-white/[0.03] px-2 py-2 cursor-pointer">
                  <Star size={12} className="text-brand-hi" />
                  <span className="text-ink-secondary truncate">{r}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="col-span-12 lg:col-span-9 space-y-4">
          {/* Uploader */}
          <Card className="relative overflow-hidden">
            <div className="grid md:grid-cols-2 gap-6 items-center">
              <div>
                <div className="text-[11px] uppercase tracking-widest text-ink-tertiary flex items-center gap-2">
                  <GeminiSpark size={12} /> Embedding search
                </div>
                <h2 className="mt-2 font-display text-[26px] font-semibold">
                  Search anyone across <span className="gradient-text">every camera</span>.
                </h2>
                <p className="mt-2 text-sm text-ink-secondary">
                  Drop a face, paste a URL, or snap directly from a live tile. Sentinel
                  matches embeddings against 48,213 sightings in the last 30 days.
                </p>
                <div className="mt-4 flex gap-2">
                  <Button variant="primary" size="md"><Upload size={14} /> Upload image</Button>
                  <Button variant="secondary" size="md"><CamIcon size={14} /> Snap from camera</Button>
                </div>
              </div>
              <div className="relative rounded-media aspect-video gradient-border shimmer overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-elev2 to-void grid place-items-center">
                  <ScanFace size={48} className="text-brand-hi opacity-70" />
                </div>
                <div className="absolute bottom-3 left-3 text-[11px] font-mono text-brand-hi flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-hi animate-pulseDot" />
                  Computing embedding · 384-D
                </div>
              </div>
            </div>
          </Card>

          {/* Results */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-[11px] uppercase tracking-widest text-ink-tertiary">
                  Top matches
                </div>
                <div className="text-[15px] font-medium mt-1">
                  {matches.length} sightings · <span className="text-ink-secondary">last 30 days</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Chip active>All zones</Chip>
                <Chip>Similarity &gt; 80%</Chip>
                <Chip>Last 24h</Chip>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {matches.map((sim, i) => (
                <div key={i} className="rounded-media hairline overflow-hidden bg-elev2 group">
                  <div className="relative aspect-square bg-gradient-to-br from-elev2 to-void grid place-items-center">
                    <svg viewBox="0 0 60 60" className="w-3/5 h-3/5">
                      <circle cx="30" cy="24" r="10" fill="#2a3253" />
                      <path d="M8,58 C10,42 20,36 30,36 C40,36 50,42 52,58 Z" fill="#1a2136" />
                    </svg>
                    <div className="absolute top-2 left-2 text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/50 border border-white/10">
                      GATE-{String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="absolute top-2 right-2 text-[10px] font-mono px-1.5 py-0.5 rounded bg-brand/15 border border-brand/40 text-brand-hi">
                      {sim}%
                    </div>
                  </div>
                  <div className="p-2.5">
                    <div className="h-1 rounded-full bg-white/[0.06] overflow-hidden">
                      <div className="h-full bg-brand-gradient" style={{ width: `${sim}%` }} />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[10px] text-ink-tertiary">
                      <span>{20 - i}m ago</span>
                      <span className="text-brand-hi opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-0.5">
                        Open <ArrowRight size={10} />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
