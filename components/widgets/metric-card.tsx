import { Card } from "@/components/ui/card";
import { Sparkline } from "@/components/widgets/sparkline";
import { cn } from "@/lib/utils";

export function MetricCard({
  label,
  value,
  delta,
  spark,
  hint,
  accent = "#7AA9FF",
  icon,
  suffix,
  footer,
}: {
  label: string;
  value: string | number;
  delta?: { value: number; positiveIsGood?: boolean };
  spark?: number[];
  hint?: string;
  accent?: string;
  icon?: React.ReactNode;
  suffix?: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const good = delta ? (delta.positiveIsGood ? delta.value >= 0 : delta.value <= 0) : true;
  return (
    <Card hover className="flex flex-col justify-between overflow-hidden">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-ink-tertiary">
            {icon}
            <span>{label}</span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-4xl font-semibold tabular-nums text-ink-primary">
              {value}
            </span>
            {suffix}
          </div>
          {hint && <div className="text-xs text-ink-tertiary mt-1">{hint}</div>}
        </div>
        {spark && (
          <div className="pt-1">
            <Sparkline data={spark} stroke={accent} />
          </div>
        )}
      </div>
      {(delta || footer) && (
        <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs">
          {delta && (
            <span
              className={cn(
                "font-mono tabular-nums",
                good ? "text-sev-low" : "text-sev-critical"
              )}
            >
              {delta.value >= 0 ? "+" : ""}
              {delta.value}%
            </span>
          )}
          <span className="text-ink-tertiary">{footer}</span>
        </div>
      )}
    </Card>
  );
}
