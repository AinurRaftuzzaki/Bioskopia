import type { Metadata } from "next";
import { Suspense } from "react";
import { ExploreView } from "@/components/movies/explore-view";
import { MovieCardSkeleton } from "@/components/movies/movie-card";

export const metadata: Metadata = {
  title: "Jelajah Film",
  description: "Jelajahi katalog film dengan filter genre, tahun rilis, rating, dan urutan.",
};

function ExploreFallback() {
  return (
    <div className="w-full space-y-8 px-4 py-8 sm:px-6 lg:px-10 2xl:px-12">
      <div className="space-y-3">
        <div className="bg-surface-elevated h-9 w-48 animate-pulse rounded-lg" />
        <div className="bg-surface-elevated h-28 animate-pulse rounded-3xl" />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
        {Array.from({ length: 10 }).map((_, index) => (
          <MovieCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<ExploreFallback />}>
      <ExploreView />
    </Suspense>
  );
}
