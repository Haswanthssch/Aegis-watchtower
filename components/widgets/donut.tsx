export function Donut({
  segments,
  size = 84,
  stroke = 12,
}: {
  segments: { value: number; color: string; label?: string }[];
  size?: number;
  stroke?: number;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const total = segments.reduce((a, b) => a + b.value, 0) || 1;
  let offset = 0;

  return (
    <svg width={size} height={size} className="block -rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="rgba(255,255,255,0.05)"
        strokeWidth={stroke}
      />
      {segments.map((s, i) => {
        const len = (s.value / total) * c;
        const el = (
          <circle
            key={i}
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={s.color}
            strokeWidth={stroke}
            strokeDasharray={`${len} ${c - len}`}
            strokeDashoffset={-offset}
            strokeLinecap="butt"
          />
        );
        offset += len;
        return el;
      })}
    </svg>
  );
}

export function StackedBars({
  data,
  height = 160,
}: {
  data: { label: string; critical: number; high: number; medium: number; low: number }[];
  height?: number;
}) {
  const max = Math.max(...data.map((d) => d.critical + d.high + d.medium + d.low));
  return (
    <div className="flex items-end gap-2 h-full" style={{ height }}>
      {data.map((d, i) => {
        const total = d.critical + d.high + d.medium + d.low;
        const pct = (v: number) => (v / max) * 100;
        return (
          <div key={i} className="flex-1 flex flex-col items-center gap-2 min-w-0">
            <div
              className="w-full rounded-md overflow-hidden bg-white/[0.03] flex flex-col-reverse"
              style={{ height: `${(total / max) * (height - 24)}px`, minHeight: 4 }}
            >
              <div style={{ height: `${pct(d.low)}%` }} className="bg-sev-low/70" />
              <div style={{ height: `${pct(d.medium)}%` }} className="bg-sev-medium/70" />
              <div style={{ height: `${pct(d.high)}%` }} className="bg-sev-high/70" />
              <div style={{ height: `${pct(d.critical)}%` }} className="bg-sev-critical/70" />
            </div>
            <div className="text-[10px] text-ink-tertiary truncate w-full text-center">
              {d.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function CalendarHeatmap() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const hours = 24;
  return (
    <div className="flex gap-2">
      <div className="flex flex-col justify-between text-[10px] text-ink-tertiary py-1">
        {days.map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-24 gap-1 flex-1" style={{ gridTemplateColumns: `repeat(${hours}, 1fr)` }}>
        {Array.from({ length: 7 * hours }).map((_, i) => {
          const v = Math.sin(i * 0.37) * 0.5 + 0.5 + Math.random() * 0.35;
          const alpha = Math.min(1, Math.max(0.05, v * v));
          return (
            <div
              key={i}
              className="aspect-square rounded-[3px]"
              style={{ background: `rgba(122,169,255,${alpha.toFixed(2)})` }}
              title={`h${i % 24}`}
            />
          );
        })}
      </div>
    </div>
  );
}
