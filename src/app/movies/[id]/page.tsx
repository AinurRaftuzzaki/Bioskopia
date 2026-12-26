import type { Metadata } from "next";
import { Suspense } from "react";
import { MovieDetailSkeleton, MovieDetailView } from "@/components/movies/movie-detail-view";

export const metadata: Metadata = {
  title: "Detail Film",
  description: "Informasi lengkap film, sinopsis, genre, durasi, rating, dan daftar pemeran.",
};

async function MovieDetailContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const movieId = Number.parseInt(id, 10);

  return <MovieDetailView movieId={movieId} />;
}

export default function MovieDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<MovieDetailSkeleton />}>
      <MovieDetailContent params={params} />
    </Suspense>
  );
}
