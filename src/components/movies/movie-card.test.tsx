import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MovieCard } from "./movie-card";
import { MovieRow } from "./movie-row";
import type { TmdbMovie } from "@/types/tmdb";

const SAMPLE_MOVIE: TmdbMovie = {
  id: 101,
  title: "Petualangan Nusantara",
  original_title: "Petualangan Nusantara",
  overview: "Kisah petualangan epik.",
  poster_path: "/poster-101.jpg",
  backdrop_path: "/backdrop-101.jpg",
  release_date: "2025-08-17",
  vote_average: 8.34,
  vote_count: 1200,
  popularity: 95.5,
  genre_ids: [12, 28],
  adult: false,
  original_language: "id",
  video: false,
};

describe("MovieCard and MovieRow", () => {
  it("renders MovieCard with title, year, rating, alt text, and detail link", () => {
    render(<MovieCard movie={SAMPLE_MOVIE} />);

    expect(
      screen.getByRole("link", { name: "Lihat detail Petualangan Nusantara" })
    ).toHaveAttribute("href", "/movies/101");
    expect(screen.getByRole("img", { name: "Poster film Petualangan Nusantara" })).toBeVisible();
    expect(screen.getByText("Petualangan Nusantara")).toBeInTheDocument();
    expect(screen.getByText("2025")).toBeInTheDocument();
    expect(screen.getByLabelText("Rating 8.3")).toBeInTheDocument();
  });

  it("renders fallback placeholder when poster_path is null", () => {
    render(<MovieCard movie={{ ...SAMPLE_MOVIE, poster_path: null }} />);

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.getAllByText("Petualangan Nusantara").length).toBeGreaterThanOrEqual(1);
  });

  it("renders MovieRow error state and triggers onRetry", () => {
    const onRetry = vi.fn();
    render(
      <MovieRow title="Film Populer" error={new Error("Jaringan bermasalah")} onRetry={onRetry} />
    );

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText("Gagal memuat Film Populer")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Coba Lagi" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("renders MovieRow items and viewAll link when loaded", () => {
    render(
      <MovieRow
        title="Sedang Trending"
        movies={[SAMPLE_MOVIE]}
        viewAllHref="/explore?sortBy=popularity.desc"
      />
    );

    expect(screen.getByRole("heading", { name: "Sedang Trending" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Lihat Semua" })).toHaveAttribute(
      "href",
      "/explore?sortBy=popularity.desc"
    );
    expect(screen.getByText("Petualangan Nusantara")).toBeInTheDocument();
  });
});
