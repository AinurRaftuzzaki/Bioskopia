const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

export type TmdbPosterSize = "w185" | "w342" | "w500" | "w780" | "original";
export type TmdbBackdropSize = "w300" | "w780" | "w1280" | "original";
export type TmdbProfileSize = "w185" | "h632" | "original";

export type TmdbImageSize = TmdbPosterSize | TmdbBackdropSize | TmdbProfileSize;

export function getTmdbImageUrl(
  path: string | null | undefined,
  size: TmdbImageSize = "w500"
): string | null {
  if (!path) return null;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${TMDB_IMAGE_BASE_URL}/${size}${normalizedPath}`;
}
