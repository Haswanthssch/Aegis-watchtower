export function ThreatGauge({ value = 62, delta = -8 }: { value?: number; delta?: number }) {
  const size = 220;
  const stroke = 14;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const arc = 0.72; // 72% of the circumference used (leaves a bottom gap)
  const filled = (value / 100) * arc * c;
  const remaining = c - filled;
  const rot = -90 - ((1 - arc) / 2) * 360; // center the arc at top

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="block">
        <defs>
          <linearGradient id="gauge" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4F8BFF" />
            <stop offset="55%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#FF5D6C" />
          </linearGradient>
        </defs>
        {/* track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={stroke}
          strokeDasharray={`${arc * c} ${c}`}
          strokeLinecap="round"
          transform={`rotate(${rot} ${size / 2} ${size / 2})`}
        />
        {/* value */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="url(#gauge)"
          strokeWidth={stroke}
          strokeDasharray={`${filled} ${c}`}
          strokeLinecap="round"
          transform={`rotate(${rot} ${size / 2} ${size / 2})`}
          style={{ filter: "drop-shadow(0 0 12px rgba(139,92,246,0.35))" }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <div className="text-[11px] tracking-widest text-ink-tertiary uppercase">
            Threat Score
          </div>
          <div className="font-display font-semibold text-5xl mt-1 tabular-nums gradient-text">
            {value}
          </div>
          <div className="mt-1 text-xs text-ink-secondary">
            <span
              className={
                delta < 0
                  ? "text-sev-low"
                  : delta > 0
                  ? "text-sev-critical"
                  : "text-ink-secondary"
              }
            >
              {delta > 0 ? "+" : ""}
              {delta}
            </span>{" "}
            vs. yesterday
          </div>
        </div>
      </div>
    </div>
  );
}
