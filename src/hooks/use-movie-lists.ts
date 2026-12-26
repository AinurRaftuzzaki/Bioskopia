"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import {
  FAVORITES_STORAGE_KEY,
  MOVIE_LISTS_CHANGE_EVENT,
  readMovieList,
  toggleMovieInList,
  WATCHLIST_STORAGE_KEY,
  writeMovieList,
  type MovieListKey,
} from "@/lib/storage/movie-lists";
import type { TmdbMovie, TmdbMovieDetail } from "@/types/tmdb";

const EMPTY_LIST: TmdbMovie[] = [];

const cache: Record<MovieListKey, { raw: string | null; list: TmdbMovie[] }> = {
  [WATCHLIST_STORAGE_KEY]: { raw: null, list: EMPTY_LIST },
  [FAVORITES_STORAGE_KEY]: { raw: null, list: EMPTY_LIST },
};

function getListSnapshot(key: MovieListKey): TmdbMovie[] {
  if (typeof window === "undefined") return EMPTY_LIST;
  try {
    const raw = window.localStorage.getItem(key);
    const entry = cache[key];
    if (raw === entry.raw) {
      return entry.list;
    }
    const parsed = readMovieList(key);
    cache[key] = { raw, list: parsed };
    return parsed;
  } catch {
    return EMPTY_LIST;
  }
}

const getWatchlistSnapshot = () => getListSnapshot(WATCHLIST_STORAGE_KEY);
const getFavoritesSnapshot = () => getListSnapshot(FAVORITES_STORAGE_KEY);
const getServerSnapshot = () => EMPTY_LIST;

function subscribeMovieLists(callback: () => void): () => void {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === WATCHLIST_STORAGE_KEY || event.key === FAVORITES_STORAGE_KEY || !event.key) {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(MOVIE_LISTS_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(MOVIE_LISTS_CHANGE_EVENT, callback);
  };
}

export function useMovieLists() {
  const watchlist = useSyncExternalStore(
    subscribeMovieLists,
    getWatchlistSnapshot,
    getServerSnapshot
  );
  const favorites = useSyncExternalStore(
    subscribeMovieLists,
    getFavoritesSnapshot,
    getServerSnapshot
  );

  const watchlistIds = useMemo(() => new Set(watchlist.map((m) => m.id)), [watchlist]);
  const favoriteIds = useMemo(() => new Set(favorites.map((m) => m.id)), [favorites]);

  const isInWatchlist = useCallback((id: number) => watchlistIds.has(id), [watchlistIds]);
  const isFavorite = useCallback((id: number) => favoriteIds.has(id), [favoriteIds]);

  const toggleWatchlist = useCallback((movie: TmdbMovie | TmdbMovieDetail) => {
    const current = readMovieList(WATCHLIST_STORAGE_KEY);
    writeMovieList(WATCHLIST_STORAGE_KEY, toggleMovieInList(current, movie));
  }, []);

  const toggleFavorite = useCallback((movie: TmdbMovie | TmdbMovieDetail) => {
    const current = readMovieList(FAVORITES_STORAGE_KEY);
    writeMovieList(FAVORITES_STORAGE_KEY, toggleMovieInList(current, movie));
  }, []);

  const clearList = useCallback((key: MovieListKey) => {
    writeMovieList(key, []);
  }, []);

  return {
    watchlist,
    favorites,
    isInWatchlist,
    isFavorite,
    toggleWatchlist,
    toggleFavorite,
    clearList,
  };
}
