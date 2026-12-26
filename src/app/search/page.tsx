import type { Metadata } from "next";
import { Suspense } from "react";
import { MovieCardSkeleton } from "@/components/movies/movie-card";
import { SearchView } from "@/components/movies/search-view";

export const metadata: Metadata = {
  title: "Cari Film",
  description: "Cari film favoritmu di Bioskopia dengan hasil instan.",
};

function SearchFallback() {
  return (
    <div className="w-full space-y-8 px-4 py-8 sm:px-6 lg:px-10 2xl:px-12">
      <div className="space-y-3">
        <div className="bg-surface-elevated h-9 w-40 animate-pulse rounded-lg" />
        <div className="bg-surface-elevated h-12 max-w-2xl animate-pulse rounded-2xl" />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
        {Array.from({ length: 10 }).map((_, index) => (
          <MovieCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<SearchFallback />}>
      <SearchView />
    </Suspense>
  );
}
