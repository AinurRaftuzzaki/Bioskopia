import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroBanner, HeroBannerSkeleton } from "./hero-banner";
import type { TmdbMovie } from "@/types/tmdb";

const MOCK_TRENDING: TmdbMovie[] = [
  {
    id: 1,
    title: "Film Pertama",
    original_title: "Film Pertama",
    overview: "Sinopsis film pertama yang menarik.",
    poster_path: "/p1.jpg",
    backdrop_path: "/b1.jpg",
    release_date: "2025-05-10",
    vote_average: 8.6,
    vote_count: 500,
    popularity: 120,
    genre_ids: [28],
    adult: false,
    original_language: "id",
    video: false,
  },
  {
    id: 2,
    title: "Film Kedua",
    original_title: "Film Kedua",
    overview: "Sinopsis film kedua yang seru.",
    poster_path: "/p2.jpg",
    backdrop_path: "/b2.jpg",
    release_date: "2025-06-20",
    vote_average: 7.9,
    vote_count: 300,
    popularity: 100,
    genre_ids: [18],
    adult: false,
    original_language: "en",
    video: false,
  },
];

describe("HeroBanner", () => {
  it("renders featured movie details and switches slides", () => {
    render(<HeroBanner movies={MOCK_TRENDING} />);

    expect(screen.getByRole("heading", { level: 1, name: "Film Pertama" })).toBeInTheDocument();
    expect(screen.getByText("Sinopsis film pertama yang menarik.")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Backdrop film Film Pertama" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Lihat Detail" })).toHaveAttribute("href", "/movies/1");

    fireEvent.click(screen.getByRole("button", { name: "Film hero berikutnya" }));
    expect(screen.getByRole("heading", { level: 1, name: "Film Kedua" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Lihat Detail" })).toHaveAttribute("href", "/movies/2");
  });

  it("renders HeroBannerSkeleton without crashing", () => {
    const { container } = render(<HeroBannerSkeleton />);
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
  });
});
