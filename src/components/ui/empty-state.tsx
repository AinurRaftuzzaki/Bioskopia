import type { ReactNode } from "react";
import { Film } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "border-border bg-surface flex flex-col items-center justify-center gap-4 rounded-3xl border px-6 py-14 text-center",
        className
      )}
    >
      <div className="bg-surface-elevated text-muted flex h-14 w-14 items-center justify-center rounded-2xl">
        {icon ?? <Film className="h-7 w-7" aria-hidden="true" />}
      </div>
      <div className="max-w-md space-y-1.5">
        <h2 className="text-foreground text-lg font-semibold">{title}</h2>
        <p className="text-muted text-sm leading-relaxed">{description}</p>
      </div>
      {action && <div className="pt-1">{action}</div>}
    </div>
  );
}
