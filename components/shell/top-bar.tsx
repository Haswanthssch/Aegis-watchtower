"use client";

import { usePathname } from "next/navigation";
import { Bell, ChevronDown, MapPin, Search } from "lucide-react";
import { GeminiSpark } from "@/components/ui/gemini-spark";
import { cn } from "@/lib/utils";

const routeLabels: Record<string, string> = {
  "/": "Dashboard",
  "/live": "Live Cameras",
  "/vehicles": "Vehicle Intelligence",
  "/people": "Person Intelligence",
  "/face-search": "Face Search",
  "/tracking": "Vehicle Tracking",
  "/investigations": "Investigations",
  "/copilot": "AI Copilot",
  "/analytics": "Analytics",
  "/settings": "Settings",
};

export function TopBar() {
  const pathname = usePathname();
  const label = routeLabels[pathname] ?? "Dashboard";

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-white/[0.06] bg-void/60 backdrop-blur-xl">
      <div className="h-full px-6 flex items-center gap-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[13px] text-ink-tertiary min-w-0">
          <span className="truncate">Aegis · Vizag HQ</span>
          <span>/</span>
          <span className="text-ink-primary truncate">{label}</span>
        </div>

        {/* Command palette */}
        <button
          className="ml-6 flex-1 max-w-[560px] group flex items-center gap-3 rounded-full h-10 px-4 glass-soft text-left hover:border-white/15 transition-colors"
          aria-label="Command palette"
        >
          <Search size={14} className="text-ink-tertiary" />
          <span className="text-sm text-ink-tertiary flex-1 truncate">
            Ask Sentinel or jump to anything…
          </span>
          <kbd className="hidden md:inline-flex items-center gap-1 text-[10px] font-mono text-ink-tertiary bg-white/[0.04] border border-white/10 rounded px-1.5 py-0.5">
            ⌘K
          </kbd>
          <GeminiSpark size={14} />
        </button>

        <div className="ml-auto flex items-center gap-3">
          <ThreatPill level="elevated" />
          <button className="hidden md:inline-flex items-center gap-2 h-9 px-3 rounded-lg glass-soft text-[13px] text-ink-secondary hover:text-ink-primary">
            <MapPin size={14} />
            Vizag HQ
            <ChevronDown size={14} />
          </button>
          <button className="relative h-9 w-9 grid place-items-center rounded-lg glass-soft text-ink-secondary hover:text-ink-primary">
            <Bell size={16} />
            <span className="absolute top-1.5 right-1.5 h-4 min-w-4 px-1 rounded-full bg-sev-critical text-[9px] font-semibold text-white grid place-items-center">
              5
            </span>
          </button>
          <div className="h-9 w-9 rounded-full bg-brand-gradient grid place-items-center text-[11px] font-semibold text-white">
            PM
          </div>
        </div>
      </div>
    </header>
  );
}

const levels = {
  low: { label: "Low", from: "#5DD6A7", to: "#22D3EE" },
  guarded: { label: "Guarded", from: "#22D3EE", to: "#4F8BFF" },
  elevated: { label: "Elevated", from: "#F4C152", to: "#FF8A4C" },
  high: { label: "High", from: "#FF8A4C", to: "#FF5D6C" },
  severe: { label: "Severe", from: "#FF5D6C", to: "#8B5CF6" },
} as const;

export function ThreatPill({ level = "elevated" }: { level?: keyof typeof levels }) {
  const l = levels[level];
  return (
    <div className="relative">
      <div
        className="absolute inset-0 rounded-full blur-md opacity-40"
        style={{ background: `linear-gradient(90deg, ${l.from}, ${l.to})` }}
      />
      <div
        className={cn(
          "relative inline-flex items-center gap-2 h-9 pl-3 pr-4 rounded-full",
          "bg-void/60 border"
        )}
        style={{
          borderImage: `linear-gradient(90deg, ${l.from}, ${l.to}) 1`,
          borderColor: l.from,
        }}
      >
        <span
          className="h-2 w-2 rounded-full animate-pulseDot"
          style={{ background: l.from, boxShadow: `0 0 10px ${l.from}` }}
        />
        <div className="leading-tight">
          <div className="text-[9px] tracking-widest uppercase text-ink-tertiary">
            Threat Level
          </div>
          <div className="text-[12px] font-medium text-ink-primary">{l.label}</div>
        </div>
      </div>
    </div>
  );
}
