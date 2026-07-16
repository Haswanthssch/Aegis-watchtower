import { cn } from "@/lib/utils";
import type { Severity } from "@/lib/mock-data";
import { SeverityDot } from "@/components/ui/chip";

/**
 * Faux camera tile — draws a stylized synthetic scene in SVG with detection boxes.
 */
export function CameraTile({
  id,
  zone,
  latency,
  status = "online",
  detections = [],
  scene = 0,
  severity,
  className,
}: {
  id: string;
  zone: string;
  latency: number;
  status?: "online" | "degraded" | "offline";
  detections?: { x: number; y: number; w: number; h: number; label: string; severity?: Severity }[];
  scene?: number;
  severity?: Severity;
  className?: string;
}) {
  const isDown = status === "offline";
  const isSlow = status === "degraded";

  return (
    <div
      className={cn(
        "group relative rounded-media overflow-hidden hairline bg-elev1 aspect-video",
        severity === "critical" && "ring-1 ring-sev-critical/60 shadow-[0_0_0_1px_rgba(255,93,108,0.35),0_0_30px_-5px_rgba(255,93,108,0.5)]",
        className
      )}
    >
      {/* Scene */}
      <Scene index={scene} />

      {/* AI overlays */}
      {!isDown &&
        detections.map((d, i) => (
          <div
            key={i}
            className="absolute pointer-events-none"
            style={{
              left: `${d.x}%`,
              top: `${d.y}%`,
              width: `${d.w}%`,
              height: `${d.h}%`,
            }}
          >
            <Bracket severity={d.severity ?? "info"} />
            <span
              className={cn(
                "absolute -top-5 left-0 text-[10px] font-mono px-1.5 py-0.5 rounded-sm border backdrop-blur-sm",
                "bg-black/50 border-white/10"
              )}
              style={{
                color:
                  d.severity === "critical"
                    ? "#FF5D6C"
                    : d.severity === "high"
                    ? "#FF8A4C"
                    : d.severity === "medium"
                    ? "#F4C152"
                    : "#7AA9FF",
              }}
            >
              {d.label}
            </span>
          </div>
        ))}

      {/* Live pill */}
      <div className="absolute top-2 left-2 inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 bg-black/50 backdrop-blur border border-white/10">
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            isDown ? "bg-ink-tertiary" : "bg-sev-critical animate-pulseDot"
          )}
        />
        <span className="text-[10px] font-medium tracking-wider text-ink-primary">
          {isDown ? "OFFLINE" : "LIVE"}
        </span>
      </div>

      {/* Latency */}
      {!isDown && (
        <div
          className={cn(
            "absolute top-2 right-2 rounded-full px-2 py-0.5 text-[10px] font-mono bg-black/50 backdrop-blur border border-white/10",
            isSlow ? "text-sev-medium" : "text-ink-secondary"
          )}
        >
          {latency}ms
        </div>
      )}

      {/* Caption */}
      <div className="absolute inset-x-0 bottom-0 p-3 pt-8 bg-gradient-to-t from-black/85 to-transparent">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-[11px] font-mono text-ink-primary truncate">{id}</div>
            <div className="text-[10px] text-ink-tertiary truncate">{zone}</div>
          </div>
          {severity && <SeverityDot level={severity} pulse />}
        </div>
      </div>

      {isDown && (
        <div className="absolute inset-0 grid place-items-center bg-black/60">
          <div className="text-ink-tertiary text-xs">Signal lost</div>
        </div>
      )}
    </div>
  );
}

function Bracket({ severity }: { severity: Severity }) {
  const color =
    severity === "critical"
      ? "#FF5D6C"
      : severity === "high"
      ? "#FF8A4C"
      : severity === "medium"
      ? "#F4C152"
      : "#7AA9FF";
  const s = { stroke: color, strokeWidth: 1.5 };
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" style={{ filter: `drop-shadow(0 0 6px ${color}66)` }}>
      <path d="M0 12 V0 H12" fill="none" {...s} />
      <path d="M100 12 V0 H88" fill="none" {...s} />
      <path d="M0 88 V100 H12" fill="none" {...s} />
      <path d="M100 88 V100 H88" fill="none" {...s} />
      <rect x="0" y="0" width="100" height="100" fill="none" stroke={color} strokeOpacity="0.25" strokeWidth="1" />
    </svg>
  );
}

function Scene({ index }: { index: number }) {
  const scenes = [
    // Corridor
    <svg key="0" viewBox="0 0 200 112" className="w-full h-full block">
      <defs>
        <linearGradient id="s0-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0F1526" />
          <stop offset="100%" stopColor="#050810" />
        </linearGradient>
      </defs>
      <rect width="200" height="112" fill="#0A0F1C" />
      <polygon points="0,112 200,112 130,50 70,50" fill="url(#s0-floor)" />
      <polygon points="70,50 130,50 200,0 0,0" fill="#070B15" />
      <line x1="70" y1="50" x2="0" y2="112" stroke="rgba(122,169,255,0.15)" />
      <line x1="130" y1="50" x2="200" y2="112" stroke="rgba(122,169,255,0.15)" />
      <line x1="100" y1="50" x2="100" y2="112" stroke="rgba(122,169,255,0.08)" />
      {/* figure */}
      <ellipse cx="100" cy="90" rx="8" ry="4" fill="rgba(0,0,0,0.6)" />
      <rect x="94" y="60" width="12" height="24" rx="4" fill="#1a2136" />
      <circle cx="100" cy="56" r="5" fill="#2a3253" />
    </svg>,
    // Server rack
    <svg key="1" viewBox="0 0 200 112" className="w-full h-full block">
      <rect width="200" height="112" fill="#080C16" />
      {Array.from({ length: 4 }).map((_, i) => (
        <g key={i} transform={`translate(${20 + i * 42},15)`}>
          <rect width="34" height="82" rx="2" fill="#0E1424" stroke="rgba(122,169,255,0.12)" />
          {Array.from({ length: 10 }).map((_, j) => (
            <rect key={j} x="2" y={4 + j * 8} width="30" height="5" rx="1" fill="#141B30" />
          ))}
          {Array.from({ length: 10 }).map((_, j) => (
            <circle key={j} cx="28" cy={6.5 + j * 8} r="0.8" fill={j % 3 === 0 ? "#5DD6A7" : "#4F8BFF"} />
          ))}
        </g>
      ))}
      <rect x="80" y="55" width="14" height="30" rx="3" fill="#1a2136" />
      <circle cx="87" cy="52" r="5" fill="#2a3253" />
    </svg>,
    // Parking lot with car
    <svg key="2" viewBox="0 0 200 112" className="w-full h-full block">
      <rect width="200" height="112" fill="#0A0F1C" />
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={i} x1={20 + i * 28} y1={30} x2={20 + i * 28} y2={100} stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
      ))}
      <rect x="70" y="55" width="46" height="20" rx="4" fill="#1a2136" />
      <rect x="76" y="49" width="34" height="12" rx="3" fill="#232c48" />
      <circle cx="80" cy="76" r="3" fill="#0a0f1c" stroke="#4F8BFF" />
      <circle cx="106" cy="76" r="3" fill="#0a0f1c" stroke="#4F8BFF" />
    </svg>,
    // Entry / lobby
    <svg key="3" viewBox="0 0 200 112" className="w-full h-full block">
      <rect width="200" height="112" fill="#080D18" />
      <rect x="60" y="20" width="80" height="70" rx="4" fill="#0F1526" stroke="rgba(122,169,255,0.15)" />
      <rect x="65" y="24" width="35" height="62" fill="rgba(79,139,255,0.05)" />
      <rect x="100" y="24" width="35" height="62" fill="rgba(79,139,255,0.05)" />
      <circle cx="40" cy="72" r="5" fill="#2a3253" />
      <rect x="34" y="76" width="12" height="20" rx="4" fill="#1a2136" />
      <circle cx="160" cy="70" r="5" fill="#2a3253" />
      <rect x="154" y="74" width="12" height="20" rx="4" fill="#1a2136" />
    </svg>,
    // Loading bay
    <svg key="4" viewBox="0 0 200 112" className="w-full h-full block">
      <rect width="200" height="112" fill="#090E19" />
      <rect x="0" y="70" width="200" height="42" fill="#0B1120" />
      <rect x="20" y="40" width="60" height="30" fill="#111830" stroke="rgba(122,169,255,0.15)" />
      <rect x="90" y="35" width="70" height="35" fill="#141B30" stroke="rgba(122,169,255,0.15)" />
      <rect x="170" y="45" width="20" height="25" fill="#0F1526" stroke="rgba(122,169,255,0.15)" />
      <circle cx="130" cy="82" r="4" fill="#2a3253" />
      <rect x="125" y="85" width="10" height="15" rx="3" fill="#1a2136" />
    </svg>,
    // Rooftop
    <svg key="5" viewBox="0 0 200 112" className="w-full h-full block">
      <defs>
        <linearGradient id="s5-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0B1130" />
          <stop offset="100%" stopColor="#080D18" />
        </linearGradient>
      </defs>
      <rect width="200" height="80" fill="url(#s5-sky)" />
      <rect y="80" width="200" height="32" fill="#0B1020" />
      <polygon points="20,80 60,50 100,80" fill="#0F1526" />
      <polygon points="110,80 150,55 190,80" fill="#111830" />
      <circle cx="30" cy="20" r="1" fill="#7AA9FF" />
      <circle cx="70" cy="15" r="1" fill="#7AA9FF" />
      <circle cx="120" cy="25" r="1" fill="#7AA9FF" />
      <circle cx="160" cy="12" r="1" fill="#7AA9FF" />
    </svg>,
  ];
  return scenes[index % scenes.length];
}
