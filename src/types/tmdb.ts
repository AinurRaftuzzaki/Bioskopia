export interface TmdbMovie {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  genre_ids: number[];
  adult: boolean;
  original_language: string;
  video: boolean;
}

export interface TmdbGenre {
  id: number;
  name: string;
}

export interface TmdbPaginatedResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface TmdbCastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
}

export interface TmdbCrewMember {
  id: number;
  name: string;
  job: string;
  department: string;
  profile_path: string | null;
}

export interface TmdbVideo {
  id: string;
  key: string;
  name: string;
  site: string;
  size: number;
  type: string;
  official: boolean;
  published_at: string;
}

export interface TmdbMovieDetail extends Omit<TmdbMovie, "genre_ids"> {
  genres: TmdbGenre[];
  runtime: number | null;
  status: string;
  tagline: string;
  budget: number;
  revenue: number;
  homepage: string | null;
  imdb_id: string | null;
  credits?: {
    cast: TmdbCastMember[];
    crew: TmdbCrewMember[];
  };
  videos?: {
    results: TmdbVideo[];
  };
  similar?: TmdbPaginatedResponse<TmdbMovie>;
}

export type MovieListCategory = "trending" | "popular" | "top_rated" | "upcoming" | "now_playing";

export type DiscoverSortOption =
  "popularity.desc" | "vote_average.desc" | "primary_release_date.desc" | "revenue.desc";

export interface DiscoverMoviesParams {
  page?: number;
  genre?: string;
  year?: number;
  minRating?: number;
  sortBy?: DiscoverSortOption;
}

export interface ApiErrorPayload {
  error: {
    code: string;
    message: string;
    status: number;
    retryAfter?: number;
  };
}
