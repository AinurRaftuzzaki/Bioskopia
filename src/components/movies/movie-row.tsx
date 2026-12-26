"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useId, useRef } from "react";
import { MovieCard, MovieCardSkeleton } from "@/components/movies/movie-card";
import { ErrorState } from "@/components/ui/error-state";
import type { TmdbMovie } from "@/types/tmdb";

interface MovieRowProps {
  title: string;
  movies?: TmdbMovie[];
  isLoading?: boolean;
  error?: Error | null;
  onRetry?: () => void;
  viewAllHref?: string;
  priorityFirstItems?: boolean;
}

export function MovieRow({
  title,
  movies = [],
  isLoading = false,
  error = null,
  onRetry,
  viewAllHref,
  priorityFirstItems = false,
}: MovieRowProps) {
  const headingId = useId();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const scrollAmount = Math.max(container.clientWidth * 0.75, 280);
    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section aria-labelledby={headingId} className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h2 id={headingId} className="text-foreground text-xl font-bold tracking-tight sm:text-2xl">
          {title}
        </h2>

        <div className="flex items-center gap-2">
          {viewAllHref && (
            <Link
              href={viewAllHref}
              className="text-accent hover:text-accent/80 mr-1 text-sm font-semibold transition-colors"
            >
              Lihat Semua
            </Link>
          )}

          {!isLoading && !error && movies.length > 0 && (
            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={() => handleScroll("left")}
                aria-label={`Geser ${title} ke kiri`}
                className="border-border bg-surface hover:bg-surface-elevated text-foreground inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll("right")}
                aria-label={`Geser ${title} ke kanan`}
                className="border-border bg-surface hover:bg-surface-elevated text-foreground inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      {error ? (
        <ErrorState
          title={`Gagal memuat ${title}`}
          message={error.message || "Terjadi kendala saat mengambil daftar film."}
          onRetry={onRetry}
        />
      ) : (
        <div
          ref={scrollContainerRef}
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0"
        >
          {isLoading
            ? Array.from({ length: 7 }).map((_, index) => (
                <MovieCardSkeleton
                  key={index}
                  className="w-36 shrink-0 snap-start sm:w-44 md:w-48"
                />
              ))
            : movies.map((movie, index) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  priority={priorityFirstItems && index < 4}
                  className="w-36 shrink-0 snap-start sm:w-44 md:w-48"
                />
              ))}
        </div>
      )}
    </section>
  );
}
