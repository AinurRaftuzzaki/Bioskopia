import { beforeEach, describe, expect, it } from "vitest";
import {
  readMovieList,
  toggleMovieInList,
  WATCHLIST_STORAGE_KEY,
  writeMovieList,
} from "./movie-lists";
import type { TmdbMovie } from "@/types/tmdb";

const MOVIE_A: TmdbMovie = {
  id: 1,
  title: "Film A",
  original_title: "Film A",
  overview: "Sinopsis A",
  poster_path: "/a.jpg",
  backdrop_path: null,
  release_date: "2025-01-01",
  vote_average: 8.0,
  vote_count: 100,
  popularity: 50,
  genre_ids: [28],
  adult: false,
  original_language: "id",
  video: false,
};

describe("movie-lists storage helpers", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("toggles a movie in and out of a list", () => {
    const added = toggleMovieInList([], MOVIE_A);
    expect(added).toHaveLength(1);
    expect(added[0]?.id).toBe(1);

    const removed = toggleMovieInList(added, MOVIE_A);
    expect(removed).toHaveLength(0);
  });

  it("persists and reads valid lists while ignoring corrupt JSON", () => {
    writeMovieList(WATCHLIST_STORAGE_KEY, [MOVIE_A]);
    expect(readMovieList(WATCHLIST_STORAGE_KEY)).toHaveLength(1);

    window.localStorage.setItem(WATCHLIST_STORAGE_KEY, "{not-valid-json");
    expect(readMovieList(WATCHLIST_STORAGE_KEY)).toEqual([]);
  });
});
