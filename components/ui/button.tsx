import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-150 focus:outline-none focus-visible:shadow-ring disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary:
    "text-white bg-brand-gradient shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] hover:brightness-110 active:brightness-95",
  secondary:
    "glass-soft text-ink-primary hover:bg-elev2 hover:border-white/15",
  ghost:
    "text-ink-secondary hover:text-ink-primary hover:bg-white/[0.04]",
  danger:
    "border border-sev-critical/50 text-sev-critical hover:bg-sev-critical/10",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4 text-sm",
  lg: "h-11 px-5 text-[15px]",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

export function Button({
  variant = "secondary",
  size = "md",
  className,
  ...rest
}: Props) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    />
  );
}
