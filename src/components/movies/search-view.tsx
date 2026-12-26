"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, Compass, Film, Search, X } from "lucide-react";
import { useState } from "react";
import { MovieCard, MovieCardSkeleton } from "@/components/movies/movie-card";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { useDebounce } from "@/hooks/use-debounce";
import { useSearchMovies } from "@/hooks/use-movies";

const QUICK_SUGGESTIONS = ["Interstellar", "Spider-Man", "Ghibli", "Dune", "Agak Laen"] as const;

export function SearchView() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [page, setPage] = useState(1);

  const debouncedQuery = useDebounce(query.trim(), 350);
  const { data, isLoading, isFetching, error, refetch } = useSearchMovies(debouncedQuery, page);

  const hasQuery = debouncedQuery.length > 0;
  const movies = data?.results ?? [];
  const totalPages = Math.min(data?.total_pages ?? 0, 500);
  const totalResults = data?.total_results ?? 0;

  const handleQueryChange = (nextValue: string) => {
    setQuery(nextValue);
    setPage(1);
  };

  const handleClear = () => {
    setQuery("");
    setPage(1);
  };

  return (
    <div className="w-full space-y-8 px-4 py-8 sm:px-6 lg:px-10 2xl:px-12">
      <div className="space-y-4">
        <div>
          <h1 className="text-foreground text-2xl font-bold tracking-tight sm:text-3xl">
            Cari Film
          </h1>
          <p className="text-muted mt-1 text-sm sm:text-base">
            Temukan film berdasarkan judul favoritmu secara instan.
          </p>
        </div>

        <div className="relative max-w-2xl">
          <label htmlFor="movie-search-input" className="sr-only">
            Cari judul film
          </label>
          <Search
            className="text-muted pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            id="movie-search-input"
            type="search"
            value={query}
            onChange={(event) => handleQueryChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape" && query) {
                handleClear();
              }
            }}
            placeholder="Ketik judul film, misalnya Inception atau Agak Laen..."
            autoComplete="off"
            className="border-border bg-surface text-foreground placeholder:text-muted focus:border-accent h-12 w-full rounded-2xl border pr-11 pl-12 text-sm shadow-sm transition-colors focus:outline-none sm:text-base"
          />
          {query && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Hapus kata kunci"
              className="text-muted hover:bg-surface-elevated hover:text-foreground absolute top-1/2 right-2.5 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full transition-colors"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {!hasQuery ? (
        <EmptyState
          icon={<Search className="h-7 w-7" aria-hidden="true" />}
          title="Mulai mencari film"
          description="Ketik judul film di kolom pencarian di atas, atau pilih salah satu kata kunci populer berikut."
          action={
            <div className="flex flex-wrap justify-center gap-2 pt-1">
              {QUICK_SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => handleQueryChange(suggestion)}
                  className="border-border bg-surface-elevated text-foreground hover:border-accent hover:text-accent rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          }
        />
      ) : isLoading ? (
        <div
          aria-label="Memuat hasil pencarian"
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7"
        >
          {Array.from({ length: 10 }).map((_, index) => (
            <MovieCardSkeleton key={index} />
          ))}
        </div>
      ) : error ? (
        <ErrorState
          title="Gagal mencari film"
          message={error.message}
          onRetry={() => void refetch()}
        />
      ) : movies.length === 0 ? (
        <EmptyState
          icon={<Film className="h-7 w-7" aria-hidden="true" />}
          title={`Tidak ada hasil untuk "${debouncedQuery}"`}
          description="Coba periksa ejaan judul, gunakan kata kunci yang lebih singkat, atau jelajahi katalog film kami."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleClear}
                className="border-border bg-surface-elevated text-foreground hover:bg-border/40 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                Reset Pencarian
              </button>
              <Link
                href="/explore"
                className="bg-accent text-accent-foreground inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                Jelajah Film
              </Link>
            </div>
          }
        />
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-muted text-sm">
              Menampilkan <span className="text-foreground font-semibold">{totalResults}</span>{" "}
              hasil untuk{" "}
              <span className="text-foreground font-semibold">&ldquo;{debouncedQuery}&rdquo;</span>
              {isFetching ? " (memperbarui...)" : ""}
            </p>
            {totalPages > 1 && (
              <p className="text-muted text-xs">
                Halaman {page} dari {totalPages}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
            {movies.map((movie, index) => (
              <MovieCard key={movie.id} movie={movie} priority={index < 5} />
            ))}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Paginasi pencarian"
              className="flex items-center justify-center gap-3 pt-4"
            >
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                className="border-border bg-surface text-foreground hover:bg-surface-elevated inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Sebelumnya</span>
              </button>
              <span className="text-muted text-sm">
                {page} / {totalPages}
              </span>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
                className="border-border bg-surface text-foreground hover:bg-surface-elevated inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span>Berikutnya</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </nav>
          )}
        </div>
      )}
    </div>
  );
}
