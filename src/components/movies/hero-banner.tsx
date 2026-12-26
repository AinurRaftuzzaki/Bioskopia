"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Compass, Flame, Info, Star } from "lucide-react";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { getTmdbImageUrl } from "@/lib/tmdb/image";
import { formatRating, formatReleaseYear } from "@/lib/utils/format";
import type { TmdbMovie } from "@/types/tmdb";

interface HeroBannerProps {
  movies: TmdbMovie[];
}

export function HeroBanner({ movies }: HeroBannerProps) {
  const featuredMovies = movies.slice(0, 5);
  const [activeIndex, setActiveIndex] = useState(0);

  const safeIndex = featuredMovies.length > 0 ? activeIndex % featuredMovies.length : 0;
  const activeMovie = featuredMovies[safeIndex];

  if (!activeMovie) {
    return null;
  }

  const backdropUrl = getTmdbImageUrl(activeMovie.backdrop_path, "w1280");
  const releaseYear = formatReleaseYear(activeMovie.release_date);
  const rating = formatRating(activeMovie.vote_average);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + featuredMovies.length) % featuredMovies.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % featuredMovies.length);
  };

  return (
    <section
      aria-label="Film trending pilihan"
      className="border-border bg-surface relative min-h-[420px] overflow-hidden rounded-3xl border shadow-sm sm:min-h-[480px] lg:min-h-[540px]"
    >
      {backdropUrl ? (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMovie.id}
            initial={{ opacity: 0.35 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={backdropUrl}
              alt={`Backdrop film ${activeMovie.title}`}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
      ) : (
        <div className="from-surface-elevated to-surface absolute inset-0 bg-gradient-to-br" />
      )}

      {/* Gradient overlays for legible contrast in light and dark mode */}
      <div className="from-background via-background/75 to-background/20 absolute inset-0 bg-gradient-to-t" />
      <div className="from-background/95 via-background/55 absolute inset-0 bg-gradient-to-r to-transparent" />

      <div className="relative z-10 flex min-h-[420px] flex-col justify-end p-6 sm:min-h-[480px] sm:p-10 lg:min-h-[540px] lg:p-14">
        <div className="max-w-2xl space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="bg-accent text-accent-foreground inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase">
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              Sedang Trending
            </span>
            <span className="border-border bg-surface/80 text-foreground inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold backdrop-blur-sm">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              {rating}
            </span>
            <span className="border-border bg-surface/80 text-muted rounded-full border px-2.5 py-1 text-xs font-medium backdrop-blur-sm">
              {releaseYear}
            </span>
          </div>

          <h1 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {activeMovie.title}
          </h1>

          <p className="text-muted line-clamp-3 text-sm leading-relaxed sm:text-base">
            {activeMovie.overview || "Sinopsis belum tersedia untuk film ini."}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={`/movies/${activeMovie.id}`}
              className="bg-accent text-accent-foreground inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-sm transition-opacity hover:opacity-90"
            >
              <Info className="h-4 w-4" aria-hidden="true" />
              Lihat Detail
            </Link>
            <Link
              href="/explore"
              className="border-border bg-surface/90 text-foreground hover:bg-surface-elevated inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold backdrop-blur-sm transition-colors"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              Jelajah Film
            </Link>
          </div>
        </div>

        {featuredMovies.length > 1 && (
          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Pilih film hero">
              {featuredMovies.map((movie, index) => {
                const isSelected = index === safeIndex;
                return (
                  <button
                    key={movie.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Tampilkan ${movie.title}`}
                    onClick={() => setActiveIndex(index)}
                    className={`h-2 rounded-full transition-all ${
                      isSelected ? "bg-accent w-7" : "bg-foreground/30 hover:bg-foreground/50 w-2"
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Film hero sebelumnya"
                className="border-border bg-surface/80 hover:bg-surface text-foreground inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Film hero berikutnya"
                className="border-border bg-surface/80 hover:bg-surface text-foreground inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition-colors"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function HeroBannerSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="border-border bg-surface relative flex min-h-[420px] flex-col justify-end rounded-3xl border p-6 sm:min-h-[480px] sm:p-10 lg:min-h-[540px] lg:p-14"
    >
      <div className="max-w-2xl space-y-4">
        <div className="flex gap-2">
          <Skeleton className="h-6 w-32 rounded-full" />
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
        <Skeleton className="h-10 w-3/4 rounded-xl sm:h-12" />
        <Skeleton className="h-4 w-full rounded-md" />
        <Skeleton className="h-4 w-5/6 rounded-md" />
        <div className="flex gap-3 pt-2">
          <Skeleton className="h-11 w-36 rounded-full" />
          <Skeleton className="h-11 w-36 rounded-full" />
        </div>
      </div>
    </div>
  );
}
