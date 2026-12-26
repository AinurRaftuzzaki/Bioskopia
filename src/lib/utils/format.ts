export function formatReleaseYear(releaseDate?: string | null): string {
  if (!releaseDate) return "TBA";
  const year = releaseDate.slice(0, 4);
  return /^\d{4}$/.test(year) ? year : "TBA";
}

export function formatRating(voteAverage?: number | null): string {
  if (typeof voteAverage !== "number" || !Number.isFinite(voteAverage) || voteAverage <= 0) {
    return "N/A";
  }
  return voteAverage.toFixed(1);
}

export function formatRuntime(minutes?: number | null): string {
  if (typeof minutes !== "number" || !Number.isFinite(minutes) || minutes <= 0) {
    return "—";
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}j`;
  return `${hours}j ${mins}m`;
}
