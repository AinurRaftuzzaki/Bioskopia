"use client";

import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import {
  ClientApiError,
  fetchDiscoverMovies,
  fetchMovieDetail,
  fetchMovieGenres,
  fetchMoviesByCategory,
  fetchSearchMovies,
} from "@/lib/tmdb/client";
import type { DiscoverMoviesParams, MovieListCategory } from "@/types/tmdb";

function shouldRetryQuery(failureCount: number, error: Error): boolean {
  if (error instanceof ClientApiError) {
    if (error.status === 400 || error.status === 404 || error.status === 503) {
      return false;
    }
  }
  return failureCount < 2;
}

export function useMoviesByCategory(category: MovieListCategory, page = 1) {
  return useQuery({
    queryKey: ["movies", "category", category, page],
    queryFn: ({ signal }) => fetchMoviesByCategory(category, page, signal),
    retry: shouldRetryQuery,
  });
}

export function useSearchMovies(query: string, page = 1) {
  const trimmed = query.trim();
  return useQuery({
    queryKey: ["movies", "search", trimmed, page],
    queryFn: ({ signal }) => fetchSearchMovies(trimmed, page, signal),
    enabled: trimmed.length > 0,
    retry: shouldRetryQuery,
  });
}

export function useDiscoverMoviesInfinite(params: Omit<DiscoverMoviesParams, "page"> = {}) {
  return useInfiniteQuery({
    queryKey: ["movies", "discover", params],
    initialPageParam: 1,
    queryFn: ({ pageParam, signal }) => fetchDiscoverMovies({ ...params, page: pageParam }, signal),
    getNextPageParam: (lastPage) =>
      lastPage.page < Math.min(lastPage.total_pages, 500) ? lastPage.page + 1 : undefined,
    retry: shouldRetryQuery,
  });
}

export function useMovieGenres() {
  return useQuery({
    queryKey: ["movies", "genres"],
    queryFn: ({ signal }) => fetchMovieGenres(signal),
    staleTime: 1000 * 60 * 60 * 24,
    retry: shouldRetryQuery,
  });
}

export function useMovieDetail(id: number) {
  return useQuery({
    queryKey: ["movies", "detail", id],
    queryFn: ({ signal }) => fetchMovieDetail(id, signal),
    enabled: Number.isFinite(id) && id > 0,
    retry: shouldRetryQuery,
  });
}
