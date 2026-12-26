import Image from "next/image";
import { User } from "lucide-react";
import { getTmdbImageUrl } from "@/lib/tmdb/image";
import type { TmdbCastMember } from "@/types/tmdb";

interface CastListProps {
  cast: TmdbCastMember[];
}

export function CastList({ cast }: CastListProps) {
  const topCast = cast.slice(0, 16);

  if (topCast.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="cast-heading" className="space-y-4">
      <h2
        id="cast-heading"
        className="text-foreground text-xl font-bold tracking-tight sm:text-2xl"
      >
        Pemeran Utama
      </h2>

      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        {topCast.map((member) => {
          const profileUrl = getTmdbImageUrl(member.profile_path, "w185");
          return (
            <article
              key={`${member.id}-${member.character}`}
              className="border-border bg-surface flex w-32 shrink-0 snap-start flex-col overflow-hidden rounded-2xl border shadow-sm sm:w-36"
            >
              <div className="bg-surface-elevated relative aspect-[3/4] w-full overflow-hidden">
                {profileUrl ? (
                  <Image
                    src={profileUrl}
                    alt={`Foto ${member.name}`}
                    fill
                    sizes="144px"
                    loading="lazy"
                    className="object-cover"
                  />
                ) : (
                  <div className="text-muted flex h-full w-full items-center justify-center">
                    <User className="h-8 w-8 opacity-60" aria-hidden="true" />
                  </div>
                )}
              </div>

              <div className="space-y-0.5 p-2.5">
                <p className="text-foreground line-clamp-1 text-xs font-semibold sm:text-sm">
                  {member.name}
                </p>
                <p className="text-muted line-clamp-2 text-xs">{member.character || "Pemeran"}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
