import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { WatchlistView } from "./watchlist-view";
import {
  FAVORITES_STORAGE_KEY,
  WATCHLIST_STORAGE_KEY,
  writeMovieList,
} from "@/lib/storage/movie-lists";
import type { TmdbMovie } from "@/types/tmdb";

const SAMPLE_WATCHLIST: TmdbMovie = {
  id: 10,
  title: "Film Watchlist",
  original_title: "Film Watchlist",
  overview: "",
  poster_path: "/10.jpg",
  backdrop_path: null,
  release_date: "2025-02-01",
  vote_average: 8.2,
  vote_count: 50,
  popularity: 30,
  genre_ids: [18],
  adult: false,
  original_language: "id",
  video: false,
};

const SAMPLE_FAVORITE: TmdbMovie = {
  ...SAMPLE_WATCHLIST,
  id: 20,
  title: "Film Favorit",
};

describe("WatchlistView", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("renders empty state when watchlist and favorites are empty", () => {
    render(<WatchlistView />);

    expect(screen.getByText("Watchlist kamu masih kosong")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Favorit/i }));
    expect(screen.getByText("Belum ada film favorit")).toBeInTheDocument();
  });

  it("displays saved movies and allows clearing active list", () => {
    writeMovieList(WATCHLIST_STORAGE_KEY, [SAMPLE_WATCHLIST]);
    writeMovieList(FAVORITES_STORAGE_KEY, [SAMPLE_FAVORITE]);

    render(<WatchlistView />);

    expect(screen.getByText("Film Watchlist")).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Watchlist (1)" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Favorit (1)" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Favorit (1)" }));
    expect(screen.getByText("Film Favorit")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Hapus Semua" }));
    expect(screen.getByText("Belum ada film favorit")).toBeInTheDocument();
  });
});
