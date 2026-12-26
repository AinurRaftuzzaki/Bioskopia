import Image from "next/image";
import Link from "next/link";
import { Film, Star } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { getTmdbImageUrl } from "@/lib/tmdb/image";
import { cn } from "@/lib/utils/cn";
import { formatRating, formatReleaseYear } from "@/lib/utils/format";
import type { TmdbMovie } from "@/types/tmdb";

interface MovieCardProps {
  movie: TmdbMovie;
  priority?: boolean;
  className?: string;
}

export function MovieCard({ movie, priority = false, className }: MovieCardProps) {
  const posterUrl = getTmdbImageUrl(movie.poster_path, "w342");
  const releaseYear = formatReleaseYear(movie.release_date);
  const rating = formatRating(movie.vote_average);

  return (
    <Link
      href={`/movies/${movie.id}`}
      className={cn(
        "group focus-visible:ring-accent flex flex-col gap-2.5 rounded-2xl transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none",
        className
      )}
    >
      <div className="border-border bg-surface-elevated relative aspect-[2/3] w-full overflow-hidden rounded-2xl border shadow-sm">
        {posterUrl ? (
          <Image
            src={posterUrl}
            alt={`Poster film ${movie.title}`}
            fill
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 200px"
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="text-muted flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
            <Film className="h-8 w-8 opacity-60" aria-hidden="true" />
            <span className="line-clamp-2 text-xs font-medium">{movie.title}</span>
          </div>
        )}

        <div
          aria-label={`Rating ${rating}`}
          className="bg-background/85 text-foreground absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold shadow-sm backdrop-blur-sm"
        >
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" />
          <span>{rating}</span>
        </div>
      </div>

      <div className="space-y-0.5 px-0.5">
        <h3 className="text-foreground group-hover:text-accent line-clamp-2 text-sm leading-snug font-semibold transition-colors">
          {movie.title}
        </h3>
        <p className="text-muted text-xs">{releaseYear}</p>
      </div>
    </Link>
  );
}

export function MovieCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-2.5", className)} aria-hidden="true">
      <Skeleton className="aspect-[2/3] w-full rounded-2xl" />
      <div className="space-y-1.5 px-0.5">
        <Skeleton className="h-4 w-4/5 rounded-md" />
        <Skeleton className="h-3 w-1/3 rounded-md" />
      </div>
    </div>
  );
}
