"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Bookmark, Calendar, Clock, Film, Heart, Play, Star, Users } from "lucide-react";
import { useState } from "react";
import { CastList } from "@/components/movies/cast-list";
import { MovieRow } from "@/components/movies/movie-row";
import { TrailerModal } from "@/components/movies/trailer-modal";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import { useMovieLists } from "@/hooks/use-movie-lists";
import { useMovieDetail } from "@/hooks/use-movies";
import { ClientApiError } from "@/lib/tmdb/client";
import { getTmdbImageUrl } from "@/lib/tmdb/image";
import { pickBestTrailer } from "@/lib/tmdb/video";
import { cn } from "@/lib/utils/cn";
import { formatRating, formatReleaseYear, formatRuntime } from "@/lib/utils/format";

interface MovieDetailViewProps {
  movieId: number;
}

export function MovieDetailView({ movieId }: MovieDetailViewProps) {
  const isValidId = Number.isFinite(movieId) && movieId > 0;
  const { data: movie, isLoading, error, refetch } = useMovieDetail(movieId);
  const { isInWatchlist, isFavorite, toggleWatchlist, toggleFavorite } = useMovieLists();
  const [trailerOpen, setTrailerOpen] = useState(false);

  if (!isValidId) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <EmptyState
          icon={<Film className="h-7 w-7" aria-hidden="true" />}
          title="ID film tidak valid"
          description="Tautan film yang kamu buka tidak valid."
          action={
            <Link
              href="/"
              className="bg-accent text-accent-foreground inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Kembali ke Beranda
            </Link>
          }
        />
      </div>
    );
  }

  if (isLoading) {
    return <MovieDetailSkeleton />;
  }

  if (error) {
    if (error instanceof ClientApiError && error.status === 404) {
      return (
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <EmptyState
            icon={<Film className="h-7 w-7" aria-hidden="true" />}
            title="Film tidak ditemukan"
            description="Film yang kamu cari tidak tersedia atau telah dihapus dari TMDB."
            action={
              <Link
                href="/explore"
                className="bg-accent text-accent-foreground inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                Jelajah Film Lainnya
              </Link>
            }
          />
        </div>
      );
    }

    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ErrorState
          title="Gagal memuat detail film"
          message={error.message}
          onRetry={() => void refetch()}
        />
      </div>
    );
  }

  if (!movie) {
    return null;
  }

  const backdropUrl = getTmdbImageUrl(movie.backdrop_path, "w1280");
  const posterUrl = getTmdbImageUrl(movie.poster_path, "w500");
  const releaseYear = formatReleaseYear(movie.release_date);
  const runtime = formatRuntime(movie.runtime);
  const rating = formatRating(movie.vote_average);
  const directors = (movie.credits?.crew ?? []).filter((member) => member.job === "Director");
  const cast = movie.credits?.cast ?? [];
  const trailer = pickBestTrailer(movie.videos?.results);
  const similarMovies = movie.similar?.results ?? [];
  const inWatchlist = isInWatchlist(movie.id);
  const favorited = isFavorite(movie.id);

  return (
    <div className="pb-14">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 h-[360px] sm:h-[440px]">
          {backdropUrl ? (
            <Image
              src={backdropUrl}
              alt={`Backdrop film ${movie.title}`}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          ) : (
            <div className="from-surface-elevated to-background h-full w-full bg-gradient-to-b" />
          )}
          <div className="from-background via-background/80 to-background/30 absolute inset-0 bg-gradient-to-t" />
        </div>

        <div className="relative z-10 w-full px-4 pt-8 sm:px-6 sm:pt-12 lg:px-10 2xl:px-12">
          <Link
            href="/explore"
            className="border-border bg-surface/85 text-foreground hover:bg-surface mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold backdrop-blur-sm transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kembali</span>
          </Link>

          <div className="flex flex-col gap-8 md:flex-row md:items-end">
            <div className="border-border bg-surface-elevated relative aspect-[2/3] w-44 shrink-0 overflow-hidden rounded-2xl border shadow-lg sm:w-56 md:w-64">
              {posterUrl ? (
                <Image
                  src={posterUrl}
                  alt={`Poster film ${movie.title}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 224px, 256px"
                  className="object-cover"
                />
              ) : (
                <div className="text-muted flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
                  <Film className="h-10 w-10 opacity-60" aria-hidden="true" />
                  <span className="text-xs font-medium">{movie.title}</span>
                </div>
              )}
            </div>

            <div className="flex-1 space-y-4">
              <div className="space-y-1.5">
                <h1 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                  {movie.title}
                </h1>
                {movie.tagline && (
                  <p className="text-muted text-sm italic sm:text-base">
                    &ldquo;{movie.tagline}&rdquo;
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span className="border-border bg-surface text-foreground inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-semibold">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                  <span>{rating}</span>
                  <span className="text-muted text-xs font-normal">
                    ({movie.vote_count.toLocaleString("id-ID")} suara)
                  </span>
                </span>

                <span className="border-border bg-surface text-muted inline-flex items-center gap-1.5 rounded-full border px-3 py-1">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>{releaseYear}</span>
                </span>

                <span className="border-border bg-surface text-muted inline-flex items-center gap-1.5 rounded-full border px-3 py-1">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>{runtime}</span>
                </span>
              </div>

              {movie.genres.length > 0 && (
                <div className="flex flex-wrap gap-2" aria-label="Genre film">
                  {movie.genres.map((genre) => (
                    <Link
                      key={genre.id}
                      href={`/explore?genre=${genre.id}`}
                      className="bg-accent/10 text-accent hover:bg-accent/20 rounded-full px-3 py-1 text-xs font-semibold transition-colors"
                    >
                      {genre.name}
                    </Link>
                  ))}
                </div>
              )}

              <div className="max-w-3xl space-y-2 pt-1">
                <h2 className="text-foreground text-base font-semibold">Sinopsis</h2>
                <p className="text-muted text-sm leading-relaxed sm:text-base">
                  {movie.overview || "Sinopsis belum tersedia untuk film ini."}
                </p>
              </div>

              {directors.length > 0 && (
                <div className="text-muted flex items-center gap-2 pt-1 text-sm">
                  <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Sutradara:{" "}
                    <span className="text-foreground font-semibold">
                      {directors.map((d) => d.name).join(", ")}
                    </span>
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {trailer ? (
                  <button
                    type="button"
                    onClick={() => setTrailerOpen(true)}
                    className="bg-accent text-accent-foreground inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-sm transition-opacity hover:opacity-90"
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    <span>Tonton Trailer</span>
                  </button>
                ) : (
                  <span className="border-border bg-surface/70 text-muted inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium">
                    Trailer belum tersedia
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => toggleWatchlist(movie)}
                  aria-pressed={inWatchlist}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-colors",
                    inWatchlist
                      ? "border-accent bg-accent/15 text-accent"
                      : "border-border bg-surface/90 text-foreground hover:bg-surface-elevated"
                  )}
                >
                  <Bookmark
                    className={cn("h-4 w-4", inWatchlist && "fill-current")}
                    aria-hidden="true"
                  />
                  <span>{inWatchlist ? "Di Watchlist" : "Simpan ke Watchlist"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleFavorite(movie)}
                  aria-pressed={favorited}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-colors",
                    favorited
                      ? "border-rose-500 bg-rose-500/15 text-rose-500"
                      : "border-border bg-surface/90 text-foreground hover:bg-surface-elevated"
                  )}
                >
                  <Heart
                    className={cn("h-4 w-4", favorited && "fill-current")}
                    aria-hidden="true"
                  />
                  <span>{favorited ? "Difavoritkan" : "Tambah ke Favorit"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-10 w-full space-y-12 px-4 sm:px-6 lg:px-10 2xl:px-12">
        <CastList cast={cast} />
        {similarMovies.length > 0 && <MovieRow title="Film Serupa" movies={similarMovies} />}
      </div>

      <TrailerModal
        video={trailer}
        movieTitle={movie.title}
        isOpen={trailerOpen}
        onClose={() => setTrailerOpen(false)}
      />
    </div>
  );
}

export function MovieDetailSkeleton() {
  return (
    <div className="w-full space-y-10 px-4 py-10 sm:px-6 lg:px-10 2xl:px-12" aria-hidden="true">
      <div className="flex flex-col gap-8 md:flex-row">
        <Skeleton className="aspect-[2/3] w-44 shrink-0 rounded-2xl sm:w-56 md:w-64" />
        <div className="flex-1 space-y-4 pt-4">
          <Skeleton className="h-10 w-2/3 rounded-xl" />
          <Skeleton className="h-5 w-1/3 rounded-md" />
          <div className="flex gap-2">
            <Skeleton className="h-8 w-24 rounded-full" />
            <Skeleton className="h-8 w-20 rounded-full" />
            <Skeleton className="h-8 w-20 rounded-full" />
          </div>
          <Skeleton className="h-4 w-full rounded-md" />
          <Skeleton className="h-4 w-5/6 rounded-md" />
          <Skeleton className="h-4 w-4/6 rounded-md" />
        </div>
      </div>
    </div>
  );
}
