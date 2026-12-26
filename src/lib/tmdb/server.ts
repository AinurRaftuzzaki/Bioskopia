import type {
  DiscoverMoviesParams,
  MovieListCategory,
  TmdbGenre,
  TmdbMovie,
  TmdbMovieDetail,
  TmdbPaginatedResponse,
} from "@/types/tmdb";

const TMDB_API_BASE_URL = "https://api.themoviedb.org/3";
const DEFAULT_LANGUAGE = "id-ID";
const DEFAULT_RETRIES = 2;
const DEFAULT_BASE_DELAY_MS = 350;
const MAX_RETRY_AFTER_MS = 3000;
const REQUEST_TIMEOUT_MS = 10000;

export class TmdbApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly retryAfter?: number;

  constructor(status: number, code: string, message: string, retryAfter?: number) {
    super(message);
    this.name = "TmdbApiError";
    this.status = status;
    this.code = code;
    this.retryAfter = retryAfter;
  }
}

export interface TmdbFetchOptions {
  revalidate?: number;
  retries?: number;
  baseDelayMs?: number;
}

function getApiKey(): string {
  const raw = process.env.TMDB_API_KEY?.trim();
  const apiKey = raw?.replace(/^["']|["']$/g, "").trim();
  if (!apiKey || apiKey === "your_tmdb_api_key_here") {
    throw new TmdbApiError(
      503,
      "MISSING_API_KEY",
      "TMDB_API_KEY belum dikonfigurasi di server. Tambahkan ke file .env.local."
    );
  }
  return apiKey;
}

function isBearerToken(key: string): boolean {
  return key.startsWith("eyJ");
}

function isRetryableStatus(status: number): boolean {
  return status === 429 || (status >= 500 && status <= 599);
}

function parseRetryAfterMs(headerValue: string | null): number | undefined {
  if (!headerValue) return undefined;
  const seconds = Number(headerValue);
  if (Number.isFinite(seconds) && seconds >= 0) {
    return Math.min(seconds * 1000, MAX_RETRY_AFTER_MS);
  }
  return undefined;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchFromTmdb<T>(
  endpoint: string,
  params: Record<string, string | number | boolean | undefined> = {},
  options: TmdbFetchOptions = {}
): Promise<T> {
  const apiKey = getApiKey();
  const retries = options.retries ?? DEFAULT_RETRIES;
  const baseDelayMs = options.baseDelayMs ?? DEFAULT_BASE_DELAY_MS;
  const revalidate = options.revalidate ?? 300;

  const url = new URL(`${TMDB_API_BASE_URL}${endpoint}`);
  const useBearer = isBearerToken(apiKey);
  if (!useBearer) {
    url.searchParams.set("api_key", apiKey);
  }
  if (!params.language) {
    url.searchParams.set("language", DEFAULT_LANGUAGE);
  }

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") {
      url.searchParams.set(key, String(value));
    }
  }

  const headers: HeadersInit = {
    Accept: "application/json",
    ...(useBearer ? { Authorization: `Bearer ${apiKey}` } : {}),
  };

  let lastError: unknown;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url.toString(), {
        headers,
        next: { revalidate },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      if (response.ok) {
        return (await response.json()) as T;
      }

      const retryAfterMs = parseRetryAfterMs(response.headers.get("retry-after"));
      const retryAfterSeconds = retryAfterMs ? Math.ceil(retryAfterMs / 1000) : undefined;

      if (isRetryableStatus(response.status) && attempt < retries) {
        const delayMs = retryAfterMs ?? baseDelayMs * 2 ** attempt;
        await sleep(delayMs);
        continue;
      }

      if (response.status === 429) {
        throw new TmdbApiError(
          429,
          "RATE_LIMITED",
          "Batas permintaan ke TMDB tercapai. Silakan coba beberapa saat lagi.",
          retryAfterSeconds
        );
      }

      if (response.status === 404) {
        throw new TmdbApiError(404, "NOT_FOUND", "Data film yang diminta tidak ditemukan.");
      }

      if (response.status === 401) {
        throw new TmdbApiError(
          502,
          "INVALID_API_KEY",
          "Kunci API TMDB tidak valid atau ditolak oleh server."
        );
      }

      throw new TmdbApiError(
        response.status >= 500 ? 502 : response.status,
        "TMDB_UPSTREAM_ERROR",
        `Gagal mengambil data dari TMDB (status ${response.status}).`
      );
    } catch (error) {
      if (error instanceof TmdbApiError) {
        throw error;
      }
      lastError = error;
      if (attempt < retries) {
        await sleep(baseDelayMs * 2 ** attempt);
        continue;
      }
    }
  }

  const message =
    lastError instanceof Error && lastError.name === "TimeoutError"
      ? "Permintaan ke TMDB melebihi batas waktu. Coba lagi."
      : "Terjadi gangguan jaringan saat menghubungi TMDB.";

  throw new TmdbApiError(504, "NETWORK_ERROR", message);
}

const CATEGORY_ENDPOINTS: Record<MovieListCategory, string> = {
  trending: "/trending/movie/week",
  popular: "/movie/popular",
  top_rated: "/movie/top_rated",
  upcoming: "/movie/upcoming",
  now_playing: "/movie/now_playing",
};

export async function getMoviesByCategory(
  category: MovieListCategory,
  page = 1
): Promise<TmdbPaginatedResponse<TmdbMovie>> {
  const endpoint = CATEGORY_ENDPOINTS[category];
  return fetchFromTmdb<TmdbPaginatedResponse<TmdbMovie>>(
    endpoint,
    { page, region: "ID" },
    { revalidate: 300 }
  );
}

export async function searchMovies(
  query: string,
  page = 1
): Promise<TmdbPaginatedResponse<TmdbMovie>> {
  return fetchFromTmdb<TmdbPaginatedResponse<TmdbMovie>>(
    "/search/movie",
    { query: query.trim(), page, include_adult: false },
    { revalidate: 60 }
  );
}

export async function discoverMovies(
  params: DiscoverMoviesParams = {}
): Promise<TmdbPaginatedResponse<TmdbMovie>> {
  const { page = 1, genre, year, minRating, sortBy = "popularity.desc" } = params;
  return fetchFromTmdb<TmdbPaginatedResponse<TmdbMovie>>(
    "/discover/movie",
    {
      page,
      with_genres: genre,
      primary_release_year: year,
      "vote_average.gte": minRating,
      "vote_count.gte": sortBy === "vote_average.desc" ? 100 : undefined,
      sort_by: sortBy,
      include_adult: false,
    },
    { revalidate: 180 }
  );
}

export async function getMovieGenres(): Promise<{ genres: TmdbGenre[] }> {
  return fetchFromTmdb<{ genres: TmdbGenre[] }>("/genre/movie/list", {}, { revalidate: 86400 });
}

export async function getMovieDetail(id: number): Promise<TmdbMovieDetail> {
  return fetchFromTmdb<TmdbMovieDetail>(
    `/movie/${id}`,
    {
      append_to_response: "credits,videos,similar",
    },
    { revalidate: 300 }
  );
}
