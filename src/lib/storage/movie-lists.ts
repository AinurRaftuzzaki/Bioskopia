import type { TmdbMovie, TmdbMovieDetail } from "@/types/tmdb";

export const WATCHLIST_STORAGE_KEY = "bioskopia-watchlist";
export const FAVORITES_STORAGE_KEY = "bioskopia-favorites";
export const MOVIE_LISTS_CHANGE_EVENT = "bioskopia-lists-change";

export type MovieListKey = typeof WATCHLIST_STORAGE_KEY | typeof FAVORITES_STORAGE_KEY;

export function toSavedMovie(movie: TmdbMovie | TmdbMovieDetail): TmdbMovie {
  const genreIds = "genre_ids" in movie ? movie.genre_ids : movie.genres.map((genre) => genre.id);

  return {
    id: movie.id,
    title: movie.title,
    original_title: movie.original_title,
    overview: movie.overview,
    poster_path: movie.poster_path,
    backdrop_path: movie.backdrop_path,
    release_date: movie.release_date,
    vote_average: movie.vote_average,
    vote_count: movie.vote_count,
    popularity: movie.popularity,
    genre_ids: genreIds,
    adult: movie.adult,
    original_language: movie.original_language,
    video: movie.video,
  };
}

export function readMovieList(key: MovieListKey): TmdbMovie[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is TmdbMovie =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as TmdbMovie).id === "number" &&
        typeof (item as TmdbMovie).title === "string"
    );
  } catch {
    return [];
  }
}

export function writeMovieList(key: MovieListKey, movies: TmdbMovie[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(movies));
    window.dispatchEvent(new Event(MOVIE_LISTS_CHANGE_EVENT));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

export function toggleMovieInList(
  list: TmdbMovie[],
  movie: TmdbMovie | TmdbMovieDetail
): TmdbMovie[] {
  const exists = list.some((item) => item.id === movie.id);
  if (exists) {
    return list.filter((item) => item.id !== movie.id);
  }
  return [toSavedMovie(movie), ...list];
}
