"use client";

import { HeroBanner, HeroBannerSkeleton } from "@/components/movies/hero-banner";
import { MovieRow } from "@/components/movies/movie-row";
import { ErrorState } from "@/components/ui/error-state";
import { useMoviesByCategory } from "@/hooks/use-movies";

export function HomeView() {
  const trending = useMoviesByCategory("trending");
  const popular = useMoviesByCategory("popular");
  const topRated = useMoviesByCategory("top_rated");
  const upcoming = useMoviesByCategory("upcoming");

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6 lg:px-8">
      {trending.isLoading ? (
        <HeroBannerSkeleton />
      ) : trending.error ? (
        <ErrorState
          title="Gagal memuat film trending"
          message={trending.error.message}
          onRetry={() => void trending.refetch()}
        />
      ) : (
        <HeroBanner movies={trending.data?.results ?? []} />
      )}

      <MovieRow
        title="Sedang Trending"
        movies={trending.data?.results}
        isLoading={trending.isLoading}
        error={trending.error}
        onRetry={() => void trending.refetch()}
        viewAllHref="/explore?sortBy=popularity.desc"
        priorityFirstItems
      />

      <MovieRow
        title="Populer Saat Ini"
        movies={popular.data?.results}
        isLoading={popular.isLoading}
        error={popular.error}
        onRetry={() => void popular.refetch()}
        viewAllHref="/explore?sortBy=popularity.desc"
      />

      <MovieRow
        title="Rating Tertinggi"
        movies={topRated.data?.results}
        isLoading={topRated.isLoading}
        error={topRated.error}
        onRetry={() => void topRated.refetch()}
        viewAllHref="/explore?sortBy=vote_average.desc"
      />

      <MovieRow
        title="Segera Tayang"
        movies={upcoming.data?.results}
        isLoading={upcoming.isLoading}
        error={upcoming.error}
        onRetry={() => void upcoming.refetch()}
        viewAllHref="/explore?sortBy=primary_release_date.desc"
      />
    </div>
  );
}
