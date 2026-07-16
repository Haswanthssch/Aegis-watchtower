import { cn } from "@/lib/utils";
import type { Severity } from "@/lib/mock-data";
import type { HTMLAttributes } from "react";

const sevColor: Record<Severity, string> = {
  critical: "bg-sev-critical",
  high: "bg-sev-high",
  medium: "bg-sev-medium",
  low: "bg-sev-low",
  info: "bg-sev-info",
};

const sevText: Record<Severity, string> = {
  critical: "text-sev-critical",
  high: "text-sev-high",
  medium: "text-sev-medium",
  low: "text-sev-low",
  info: "text-sev-info",
};

export function SeverityDot({ level, pulse = false, size = 8 }: { level: Severity; pulse?: boolean; size?: number }) {
  return (
    <span
      className={cn(
        "inline-block rounded-full shrink-0",
        sevColor[level],
        pulse && "animate-pulseDot"
      )}
      style={{
        width: size,
        height: size,
        boxShadow: `0 0 12px currentColor`,
      }}
    />
  );
}

type ChipProps = HTMLAttributes<HTMLSpanElement> & {
  severity?: Severity;
  active?: boolean;
  ai?: boolean;
};

export function Chip({ className, severity, active, ai, children, ...rest }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium border transition-colors",
        active
          ? "border-brand/40 bg-brand/10 text-brand-hi"
          : "border-white/10 bg-white/[0.03] text-ink-secondary hover:text-ink-primary hover:border-white/20",
        ai && "border-brand/40 bg-brand/10 text-brand-hi",
        className
      )}
      {...rest}
    >
      {severity && <SeverityDot level={severity} size={6} />}
      {children}
    </span>
  );
}

export function SeverityPill({ level, label }: { level: Severity; label?: string }) {
  const map: Record<Severity, string> = {
    critical: "Critical",
    high: "High",
    medium: "Medium",
    low: "Low",
    info: "Info",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium border",
        "border-white/10 bg-white/[0.03]",
        sevText[level]
      )}
    >
      <SeverityDot level={level} size={6} />
      {label ?? map[level]}
    </span>
  );
}
