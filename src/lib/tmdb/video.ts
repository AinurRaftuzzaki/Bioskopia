import type { TmdbVideo } from "@/types/tmdb";

export function pickBestTrailer(videos: TmdbVideo[] = []): TmdbVideo | null {
  const youtubeVideos = videos.filter(
    (video) => video.site.toLowerCase() === "youtube" && Boolean(video.key)
  );

  if (youtubeVideos.length === 0) {
    return null;
  }

  return (
    youtubeVideos.find((v) => v.type === "Trailer" && v.official) ??
    youtubeVideos.find((v) => v.type === "Trailer") ??
    youtubeVideos.find((v) => v.type === "Teaser" && v.official) ??
    youtubeVideos.find((v) => v.type === "Teaser") ??
    youtubeVideos[0] ??
    null
  );
}
