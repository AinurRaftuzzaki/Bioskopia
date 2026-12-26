import type {
  ApiErrorPayload,
  DiscoverMoviesParams,
  MovieListCategory,
  TmdbGenre,
  TmdbMovie,
  TmdbMovieDetail,
  TmdbPaginatedResponse,
} from "@/types/tmdb";

export class ClientApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly retryAfter?: number;

  constructor(status: number, code: string, message: string, retryAfter?: number) {
    super(message);
    this.name = "ClientApiError";
    this.status = status;
    this.code = code;
    this.retryAfter = retryAfter;
  }
}

async function fetchJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    let payload: ApiErrorPayload | null = null;
    try {
      payload = (await response.json()) as ApiErrorPayload;
    } catch {
      payload = null;
    }

    const message = payload?.error?.message ?? "Gagal memuat data film. Silakan coba lagi.";
    const code = payload?.error?.code ?? "REQUEST_FAILED";
    const retryAfter = payload?.error?.retryAfter;

    throw new ClientApiError(response.status, code, message, retryAfter);
  }

  return (await response.json()) as T;
}

export function fetchMoviesByCategory(
  category: MovieListCategory,
  page = 1,
  signal?: AbortSignal
): Promise<TmdbPaginatedResponse<TmdbMovie>> {
  const params = new URLSearchParams({ category, page: String(page) });
  return fetchJson<TmdbPaginatedResponse<TmdbMovie>>(`/api/tmdb/movies?${params}`, signal);
}

export function fetchSearchMovies(
  query: string,
  page = 1,
  signal?: AbortSignal
): Promise<TmdbPaginatedResponse<TmdbMovie>> {
  const params = new URLSearchParams({ query, page: String(page) });
  return fetchJson<TmdbPaginatedResponse<TmdbMovie>>(`/api/tmdb/search?${params}`, signal);
}

export function fetchDiscoverMovies(
  params: DiscoverMoviesParams = {},
  signal?: AbortSignal
): Promise<TmdbPaginatedResponse<TmdbMovie>> {
  const searchParams = new URLSearchParams();
  if (params.page) searchParams.set("page", String(params.page));
  if (params.genre) searchParams.set("genre", params.genre);
  if (params.year) searchParams.set("year", String(params.year));
  if (params.minRating !== undefined) searchParams.set("minRating", String(params.minRating));
  if (params.sortBy) searchParams.set("sortBy", params.sortBy);

  return fetchJson<TmdbPaginatedResponse<TmdbMovie>>(`/api/tmdb/discover?${searchParams}`, signal);
}

export function fetchMovieGenres(signal?: AbortSignal): Promise<{ genres: TmdbGenre[] }> {
  return fetchJson<{ genres: TmdbGenre[] }>("/api/tmdb/genres", signal);
}

export function fetchMovieDetail(id: number, signal?: AbortSignal): Promise<TmdbMovieDetail> {
  return fetchJson<TmdbMovieDetail>(`/api/tmdb/movies/${id}`, signal);
}
