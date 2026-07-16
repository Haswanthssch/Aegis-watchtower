import { cn } from "@/lib/utils";

/**
 * Stylized dark "Google Maps"-style backdrop drawn purely in SVG.
 * Renders a scale-aware road mesh, water body, blocks, and optional pins/routes.
 */
export function MiniMap({
  className,
  pins = [],
  route,
  predicted,
  heatmap = false,
}: {
  className?: string;
  pins?: { x: number; y: number; severity?: "critical" | "high" | "medium" | "low" | "info"; label?: string; live?: boolean }[];
  route?: { x: number; y: number }[];
  predicted?: { x: number; y: number }[];
  heatmap?: boolean;
}) {
  const sev = {
    critical: "#FF5D6C",
    high: "#FF8A4C",
    medium: "#F4C152",
    low: "#5DD6A7",
    info: "#4F8BFF",
  } as const;

  return (
    <div className={cn("relative overflow-hidden rounded-media", className)}>
      <svg viewBox="0 0 400 260" className="w-full h-full block">
        <defs>
          <linearGradient id="mm-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0A0F1C" />
            <stop offset="100%" stopColor="#070A12" />
          </linearGradient>
          <linearGradient id="mm-route" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4F8BFF" />
            <stop offset="60%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
          <radialGradient id="mm-heat" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#FF5D6C" stopOpacity="0.6" />
            <stop offset="40%" stopColor="#F4C152" stopOpacity="0.35" />
            <stop offset="70%" stopColor="#8B5CF6" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#4F8BFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="260" fill="url(#mm-bg)" />

        {/* Blocks */}
        <g fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.05)">
          <rect x="20" y="20" width="80" height="60" rx="4" />
          <rect x="110" y="20" width="120" height="50" rx="4" />
          <rect x="240" y="20" width="140" height="80" rx="4" />
          <rect x="20" y="90" width="140" height="60" rx="4" />
          <rect x="170" y="80" width="60" height="70" rx="4" />
          <rect x="240" y="110" width="80" height="40" rx="4" />
          <rect x="20" y="160" width="70" height="80" rx="4" />
          <rect x="100" y="160" width="150" height="80" rx="4" />
          <rect x="260" y="160" width="120" height="80" rx="4" />
        </g>

        {/* Water */}
        <path
          d="M330,100 Q360,110 380,140 T380,220 L400,220 L400,260 L300,260 Z"
          fill="rgba(79,139,255,0.05)"
          stroke="rgba(79,139,255,0.15)"
        />

        {/* Roads */}
        <g stroke="rgba(122,169,255,0.28)" strokeWidth="1.5" fill="none">
          <path d="M0,155 L400,155" />
          <path d="M0,80 L400,80" />
          <path d="M100,0 L100,260" />
          <path d="M240,0 L240,260" />
        </g>
        <g stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" fill="none">
          <path d="M0,40 L400,40" />
          <path d="M0,200 L400,200" />
          <path d="M60,0 L60,260" />
          <path d="M170,0 L170,260" />
          <path d="M320,0 L320,260" />
        </g>

        {heatmap && (
          <g>
            <ellipse cx="130" cy="120" rx="90" ry="60" fill="url(#mm-heat)" />
            <ellipse cx="290" cy="180" rx="70" ry="50" fill="url(#mm-heat)" opacity="0.7" />
            <ellipse cx="70" cy="210" rx="50" ry="40" fill="url(#mm-heat)" opacity="0.5" />
          </g>
        )}

        {route && route.length > 1 && (
          <path
            d={route.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ")}
            stroke="url(#mm-route)"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            style={{ filter: "drop-shadow(0 0 6px rgba(139,92,246,0.5))" }}
          />
        )}
        {predicted && predicted.length > 1 && (
          <path
            d={predicted.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ")}
            stroke="url(#mm-route)"
            strokeDasharray="4 4"
            strokeWidth="2"
            fill="none"
            opacity="0.7"
          />
        )}

        {pins.map((p, i) => {
          const c = sev[p.severity ?? "info"];
          return (
            <g key={i} transform={`translate(${p.x},${p.y})`}>
              {p.live && (
                <circle r="12" fill={c} opacity="0.15">
                  <animate attributeName="r" from="6" to="16" dur="1.8s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.35" to="0" dur="1.8s" repeatCount="indefinite" />
                </circle>
              )}
              <circle r="6" fill="#0B0F16" stroke={c} strokeWidth="1.5" />
              <circle r="2.2" fill={c} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
