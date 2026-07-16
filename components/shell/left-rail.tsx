"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Video,
  Car,
  Users,
  ScanFace,
  Route,
  FolderSearch,
  Sparkles,
  BarChart3,
  Settings,
  HelpCircle,
  ChevronsLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ShieldGlyph } from "@/components/ui/gemini-spark";
import { SeverityDot } from "@/components/ui/chip";

const nav = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/live", label: "Live Cameras", icon: Video },
  { href: "/vehicles", label: "Vehicle Intelligence", icon: Car },
  { href: "/people", label: "Person Intelligence", icon: Users },
  { href: "/face-search", label: "Face Search", icon: ScanFace },
  { href: "/tracking", label: "Vehicle Tracking", icon: Route },
  { href: "/investigations", label: "Investigations", icon: FolderSearch },
  { href: "/copilot", label: "AI Copilot", icon: Sparkles },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
];

export function LeftRail() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-[248px] z-40 flex flex-col border-r border-white/[0.06] bg-void/60 backdrop-blur-xl">
      {/* Brand */}
      <div className="h-16 px-5 flex items-center gap-3 border-b border-white/[0.06]">
        <ShieldGlyph size={26} />
        <div className="flex-1 min-w-0">
          <div className="font-display text-[15px] font-semibold tracking-tight leading-none">
            <span className="gradient-text">AI</span>{" "}
            <span className="text-ink-primary">Sentinel</span>
          </div>
          <div className="text-[10px] text-ink-tertiary mt-1 truncate">
            Security Intelligence
          </div>
        </div>
        <button className="text-ink-tertiary hover:text-ink-primary transition-colors">
          <ChevronsLeft size={16} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {nav.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] transition-colors",
                active
                  ? "bg-white/[0.05] text-ink-primary"
                  : "text-ink-secondary hover:text-ink-primary hover:bg-white/[0.03]"
              )}
            >
              {active && (
                <span
                  className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full"
                  style={{
                    background:
                      "linear-gradient(180deg, #4F8BFF, #8B5CF6, #22D3EE)",
                  }}
                />
              )}
              <Icon
                size={17}
                strokeWidth={active ? 2 : 1.5}
                className={cn(
                  "shrink-0",
                  active ? "text-brand-hi" : "text-ink-secondary group-hover:text-ink-primary"
                )}
              />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}

        <div className="my-3 border-t border-white/[0.06]" />

        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] transition-colors",
            pathname.startsWith("/settings")
              ? "bg-white/[0.05] text-ink-primary"
              : "text-ink-secondary hover:text-ink-primary hover:bg-white/[0.03]"
          )}
        >
          <Settings size={17} strokeWidth={1.5} />
          <span>Settings</span>
        </Link>
        <div className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] text-ink-secondary hover:text-ink-primary hover:bg-white/[0.03] transition-colors cursor-pointer">
          <HelpCircle size={17} strokeWidth={1.5} />
          <span>Help</span>
        </div>
      </nav>

      {/* Workspace switcher */}
      <div className="border-t border-white/[0.06] p-3">
        <div className="flex items-center gap-3 rounded-xl px-3 py-2.5 bg-white/[0.03] hairline">
          <div className="h-8 w-8 rounded-lg bg-brand-gradient grid place-items-center text-[11px] font-semibold text-white">
            AV
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[12px] font-medium truncate">Aegis · Vizag HQ</div>
            <div className="flex items-center gap-1.5 text-[10px] text-ink-tertiary">
              <SeverityDot level="low" size={5} />
              All systems nominal
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
