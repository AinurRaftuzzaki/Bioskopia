"use client";

import { RotateCcw, SlidersHorizontal } from "lucide-react";
import type { DiscoverSortOption, TmdbGenre } from "@/types/tmdb";

export interface ExploreFilterState {
  genre: string;
  year: string;
  minRating: string;
  sortBy: DiscoverSortOption;
}

interface ExploreFiltersProps {
  filters: ExploreFilterState;
  genres: TmdbGenre[];
  isLoadingGenres?: boolean;
  onChange: (next: ExploreFilterState) => void;
  onReset: () => void;
}

const CURRENT_YEAR = 2026;
const YEAR_OPTIONS = Array.from({ length: CURRENT_YEAR - 1979 }, (_, index) =>
  String(CURRENT_YEAR - index)
);

const RATING_OPTIONS = [
  { value: "", label: "Semua Rating" },
  { value: "6", label: "6.0+ Ke Atas" },
  { value: "7", label: "7.0+ Ke Atas" },
  { value: "8", label: "8.0+ Ke Atas" },
  { value: "9", label: "9.0+ Ke Atas" },
] as const;

const SORT_OPTIONS: Array<{ value: DiscoverSortOption; label: string }> = [
  { value: "popularity.desc", label: "Terpopuler" },
  { value: "vote_average.desc", label: "Rating Tertinggi" },
  { value: "primary_release_date.desc", label: "Terbaru" },
  { value: "revenue.desc", label: "Pendapatan Tertinggi" },
];

export function ExploreFilters({
  filters,
  genres,
  isLoadingGenres = false,
  onChange,
  onReset,
}: ExploreFiltersProps) {
  const hasActiveFilters =
    filters.genre !== "" ||
    filters.year !== "" ||
    filters.minRating !== "" ||
    filters.sortBy !== "popularity.desc";

  return (
    <section
      aria-label="Filter daftar film"
      className="border-border bg-surface rounded-3xl border p-4 shadow-sm sm:p-5"
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="text-foreground flex items-center gap-2 text-sm font-semibold">
          <SlidersHorizontal className="text-accent h-4 w-4" aria-hidden="true" />
          <span>Filter &amp; Urutkan</span>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="text-accent hover:bg-accent/10 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Filter</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-1.5">
          <label htmlFor="filter-genre" className="text-muted block text-xs font-medium">
            Genre
          </label>
          <select
            id="filter-genre"
            value={filters.genre}
            disabled={isLoadingGenres}
            onChange={(event) => onChange({ ...filters, genre: event.target.value })}
            className="border-border bg-background text-foreground focus:border-accent h-10 w-full rounded-xl border px-3 text-sm transition-colors focus:outline-none disabled:opacity-60"
          >
            <option value="">Semua Genre</option>
            {genres.map((genre) => (
              <option key={genre.id} value={String(genre.id)}>
                {genre.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="filter-year" className="text-muted block text-xs font-medium">
            Tahun Rilis
          </label>
          <select
            id="filter-year"
            value={filters.year}
            onChange={(event) => onChange({ ...filters, year: event.target.value })}
            className="border-border bg-background text-foreground focus:border-accent h-10 w-full rounded-xl border px-3 text-sm transition-colors focus:outline-none"
          >
            <option value="">Semua Tahun</option>
            {YEAR_OPTIONS.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="filter-rating" className="text-muted block text-xs font-medium">
            Rating Minimum
          </label>
          <select
            id="filter-rating"
            value={filters.minRating}
            onChange={(event) => onChange({ ...filters, minRating: event.target.value })}
            className="border-border bg-background text-foreground focus:border-accent h-10 w-full rounded-xl border px-3 text-sm transition-colors focus:outline-none"
          >
            {RATING_OPTIONS.map((option) => (
              <option key={option.value || "all"} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="filter-sort" className="text-muted block text-xs font-medium">
            Urutkan Berdasarkan
          </label>
          <select
            id="filter-sort"
            value={filters.sortBy}
            onChange={(event) =>
              onChange({ ...filters, sortBy: event.target.value as DiscoverSortOption })
            }
            className="border-border bg-background text-foreground focus:border-accent h-10 w-full rounded-xl border px-3 text-sm transition-colors focus:outline-none"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}
