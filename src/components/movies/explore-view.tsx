"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Film, Loader2 } from "lucide-react";
import { useCallback, useMemo } from "react";
import { ExploreFilters, type ExploreFilterState } from "@/components/movies/explore-filters";
import { MovieCard, MovieCardSkeleton } from "@/components/movies/movie-card";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { useDiscoverMoviesInfinite, useMovieGenres } from "@/hooks/use-movies";
import type { DiscoverSortOption, TmdbMovie } from "@/types/tmdb";

const VALID_SORTS = new Set<DiscoverSortOption>([
  "popularity.desc",
  "vote_average.desc",
  "primary_release_date.desc",
  "revenue.desc",
]);

const DEFAULT_FILTERS: ExploreFilterState = {
  genre: "",
  year: "",
  minRating: "",
  sortBy: "popularity.desc",
};

export function ExploreView() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const filters: ExploreFilterState = useMemo(() => {
    const sortParam = searchParams.get("sortBy") as DiscoverSortOption | null;
    return {
      genre: searchParams.get("genre") ?? "",
      year: searchParams.get("year") ?? "",
      minRating: searchParams.get("minRating") ?? "",
      sortBy: sortParam && VALID_SORTS.has(sortParam) ? sortParam : "popularity.desc",
    };
  }, [searchParams]);

  const updateFilters = useCallback(
    (next: ExploreFilterState) => {
      const params = new URLSearchParams();
      if (next.genre) params.set("genre", next.genre);
      if (next.year) params.set("year", next.year);
      if (next.minRating) params.set("minRating", next.minRating);
      if (next.sortBy !== "popularity.desc") params.set("sortBy", next.sortBy);

      const queryString = params.toString();
      router.replace(queryString ? `/explore?${queryString}` : "/explore", { scroll: false });
    },
    [router]
  );

  const genresQuery = useMovieGenres();
  const discoverQuery = useDiscoverMoviesInfinite({
    genre: filters.genre || undefined,
    year: filters.year ? Number.parseInt(filters.year, 10) : undefined,
    minRating: filters.minRating ? Number.parseFloat(filters.minRating) : undefined,
    sortBy: filters.sortBy,
  });

  const { hasNextPage, isFetchingNextPage, fetchNextPage, isFetchNextPageError } = discoverQuery;

  const sentinelRef = useIntersectionObserver<HTMLDivElement>({
    enabled: Boolean(hasNextPage) && !isFetchingNextPage && !isFetchNextPageError,
    onIntersect: () => {
      void fetchNextPage();
    },
  });

  const movies = useMemo(() => {
    const seen = new Set<number>();
    const unique: TmdbMovie[] = [];
    for (const page of discoverQuery.data?.pages ?? []) {
      for (const movie of page.results) {
        if (!seen.has(movie.id)) {
          seen.add(movie.id);
          unique.push(movie);
        }
      }
    }
    return unique;
  }, [discoverQuery.data]);

  const totalResults = discoverQuery.data?.pages[0]?.total_results ?? 0;

  return (
    <div className="w-full space-y-8 px-4 py-8 sm:px-6 lg:px-10 2xl:px-12">
      <div>
        <h1 className="text-foreground text-2xl font-bold tracking-tight sm:text-3xl">
          Jelajah Film
        </h1>
        <p className="text-muted mt-1 text-sm sm:text-base">
          Saring katalog film berdasarkan genre, tahun rilis, rating minimum, dan urutan.
        </p>
      </div>

      <ExploreFilters
        filters={filters}
        genres={genresQuery.data?.genres ?? []}
        isLoadingGenres={genresQuery.isLoading}
        onChange={updateFilters}
        onReset={() => updateFilters(DEFAULT_FILTERS)}
      />

      {discoverQuery.isLoading ? (
        <div
          aria-label="Memuat daftar film"
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7"
        >
          {Array.from({ length: 15 }).map((_, index) => (
            <MovieCardSkeleton key={index} />
          ))}
        </div>
      ) : discoverQuery.error && movies.length === 0 ? (
        <ErrorState
          title="Gagal memuat katalog film"
          message={discoverQuery.error.message}
          onRetry={() => void discoverQuery.refetch()}
        />
      ) : movies.length === 0 ? (
        <EmptyState
          icon={<Film className="h-7 w-7" aria-hidden="true" />}
          title="Tidak ada film yang cocok"
          description="Coba ubah atau reset kombinasi filter genre, tahun, atau rating minimum."
          action={
            <button
              type="button"
              onClick={() => updateFilters(DEFAULT_FILTERS)}
              className="bg-accent text-accent-foreground rounded-full px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
            >
              Reset Semua Filter
            </button>
          }
        />
      ) : (
        <div className="space-y-6">
          <p className="text-muted text-sm">
            Ditemukan{" "}
            <span className="text-foreground font-semibold">
              {totalResults.toLocaleString("id-ID")}
            </span>{" "}
            film
          </p>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
            {movies.map((movie, index) => (
              <MovieCard key={movie.id} movie={movie} priority={index < 5} />
            ))}
            {isFetchingNextPage &&
              Array.from({ length: 5 }).map((_, index) => (
                <MovieCardSkeleton key={`next-skeleton-${index}`} />
              ))}
          </div>

          {isFetchNextPageError && (
            <ErrorState
              title="Gagal memuat halaman berikutnya"
              message="Terjadi kendala saat memuat film tambahan."
              onRetry={() => void fetchNextPage()}
            />
          )}

          {hasNextPage ? (
            <div ref={sentinelRef} className="flex flex-col items-center justify-center gap-3 py-4">
              {isFetchingNextPage ? (
                <span className="text-muted inline-flex items-center gap-2 text-sm">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Memuat film lainnya...
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => void fetchNextPage()}
                  className="border-border bg-surface text-foreground hover:bg-surface-elevated rounded-full border px-6 py-2.5 text-sm font-semibold transition-colors"
                >
                  Muat Lebih Banyak
                </button>
              )}
            </div>
          ) : (
            <p className="text-muted py-4 text-center text-xs">
              Semua film untuk filter ini sudah ditampilkan.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
