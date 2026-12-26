"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  title = "Terjadi kendala saat memuat data",
  message = "Silakan periksa koneksi atau coba beberapa saat lagi.",
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "border-border bg-surface flex flex-col items-center justify-center gap-3 rounded-2xl border px-6 py-10 text-center",
        className
      )}
    >
      <div className="bg-accent/10 text-accent flex h-12 w-12 items-center justify-center rounded-full">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </div>
      <div className="max-w-md space-y-1">
        <h3 className="text-foreground text-base font-semibold">{title}</h3>
        <p className="text-muted text-sm">{message}</p>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="border-border bg-surface-elevated text-foreground hover:bg-border/40 mt-1 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Coba Lagi</span>
        </button>
      )}
    </div>
  );
}
