import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  subtitle,
  actions,
  chips,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  chips?: React.ReactNode;
}) {
  return (
    <div className="mb-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="min-w-0">
          <h1 className="font-display text-[26px] leading-tight font-semibold text-ink-primary">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1.5 text-[14px] text-ink-secondary max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
        {actions && (
          <div className={cn("flex items-center gap-2")}>{actions}</div>
        )}
      </div>
      {chips && <div className="mt-4 flex items-center gap-2 flex-wrap">{chips}</div>}
    </div>
  );
}
