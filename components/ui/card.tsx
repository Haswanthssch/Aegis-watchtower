import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  as?: "div" | "section" | "article";
  glass?: boolean;
  padding?: "sm" | "md" | "lg";
  hover?: boolean;
};

const padMap = { sm: "p-4", md: "p-6", lg: "p-8" };

export function Card({
  className,
  glass = true,
  padding = "md",
  hover = false,
  as = "div",
  ...rest
}: CardProps) {
  const Comp = as as any;
  return (
    <Comp
      className={cn(
        "rounded-card relative",
        glass ? "glass" : "bg-elev1 hairline",
        padMap[padding],
        hover &&
          "transition-all duration-200 hover:-translate-y-0.5 hover:border-white/15 hover:shadow-elev",
        className
      )}
      {...rest}
    />
  );
}

export function CardHeader({
  title,
  subtitle,
  action,
  icon,
  ai,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
  ai?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4 mb-4">
      <div className="flex items-start gap-3 min-w-0">
        {icon && (
          <div className="mt-0.5 h-8 w-8 rounded-lg bg-elev2 hairline grid place-items-center text-ink-secondary">
            {icon}
          </div>
        )}
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-[15px] font-medium text-ink-primary truncate">
              {title}
            </h3>
            {ai && (
              <span className="inline-flex items-center gap-1 rounded-full bg-brand/10 text-brand-hi text-[10px] font-medium px-2 py-0.5 border border-brand/30">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-hi" />
                Gemini
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-xs text-ink-tertiary mt-0.5 truncate">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {action}
    </div>
  );
}
