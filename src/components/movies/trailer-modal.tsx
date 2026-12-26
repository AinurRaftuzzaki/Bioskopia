"use client";

import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { TmdbVideo } from "@/types/tmdb";

interface TrailerModalProps {
  video: TmdbVideo | null;
  movieTitle: string;
  isOpen: boolean;
  onClose: () => void;
}

export function TrailerModal({ video, movieTitle, isOpen, onClose }: TrailerModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !video) {
    return null;
  }

  const embedUrl = `https://www.youtube-nocookie.com/embed/${video.key}?autoplay=1&rel=0`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="trailer-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="border-border bg-surface relative w-full max-w-4xl overflow-hidden rounded-3xl border shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="border-border flex items-center justify-between gap-4 border-b px-5 py-3.5">
          <h2 id="trailer-modal-title" className="text-foreground truncate text-base font-semibold">
            Trailer: {movieTitle}
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup modal trailer"
            className="border-border bg-surface-elevated text-foreground hover:bg-border/50 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="relative aspect-video w-full bg-black">
          <iframe
            src={embedUrl}
            title={`Trailer YouTube untuk ${movieTitle}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
