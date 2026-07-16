import { cn } from "@/lib/utils";

export function GeminiSpark({
  className,
  size = 16,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={cn("shrink-0", className)}
      aria-hidden
    >
      <defs>
        <linearGradient id="gsp" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7AA9FF" />
          <stop offset="55%" stopColor="#B491FF" />
          <stop offset="100%" stopColor="#6EE7F0" />
        </linearGradient>
      </defs>
      <path
        d="M12 2c.6 4.4 3.6 7.4 8 8-4.4.6-7.4 3.6-8 8-.6-4.4-3.6-7.4-8-8 4.4-.6 7.4-3.6 8-8z"
        fill="url(#gsp)"
      />
    </svg>
  );
}

export function ShieldGlyph({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      className={cn("shrink-0", className)}
      aria-hidden
    >
      <defs>
        <linearGradient id="sglyph" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7AA9FF" />
          <stop offset="55%" stopColor="#B491FF" />
          <stop offset="100%" stopColor="#6EE7F0" />
        </linearGradient>
      </defs>
      <path
        d="M16 3.5 27 7.2v9.1c0 6.9-4.7 11.6-11 13.2-6.3-1.6-11-6.3-11-13.2V7.2L16 3.5z"
        stroke="url(#sglyph)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16.5" r="3.2" stroke="url(#sglyph)" strokeWidth="1.5" />
      <circle cx="16" cy="16.5" r="1" fill="url(#sglyph)" />
    </svg>
  );
}
