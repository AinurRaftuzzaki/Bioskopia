import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MovieDetailView } from "./movie-detail-view";
import * as movieHooks from "@/hooks/use-movies";
import type { TmdbMovieDetail } from "@/types/tmdb";

const MOCK_DETAIL: TmdbMovieDetail = {
  id: 42,
  title: "Bintang Timur",
  original_title: "Bintang Timur",
  overview: "Kisah perjalanan menembus batas.",
  poster_path: "/poster-42.jpg",
  backdrop_path: "/backdrop-42.jpg",
  release_date: "2025-04-12",
  vote_average: 8.7,
  vote_count: 1450,
  popularity: 110,
  adult: false,
  original_language: "id",
  video: false,
  genres: [
    { id: 18, name: "Drama" },
    { id: 12, name: "Petualangan" },
  ],
  runtime: 128,
  status: "Released",
  tagline: "Cahaya di ufuk timur.",
  budget: 0,
  revenue: 0,
  homepage: null,
  imdb_id: null,
  credits: {
    cast: [
      {
        id: 1001,
        name: "Raka Pratama",
        character: "Arya",
        profile_path: "/cast-1.jpg",
        order: 0,
      },
    ],
    crew: [
      {
        id: 2001,
        name: "Sinta Dewi",
        job: "Director",
        department: "Directing",
        profile_path: null,
      },
    ],
  },
  videos: { results: [] },
  similar: { page: 1, results: [], total_pages: 0, total_results: 0 },
};

function renderWithQuery(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}

describe("MovieDetailView", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders movie details, director, genres, and cast", () => {
    vi.spyOn(movieHooks, "useMovieDetail").mockReturnValue({
      data: MOCK_DETAIL,
      isLoading: false,
      error: null,
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof movieHooks.useMovieDetail>);

    renderWithQuery(<MovieDetailView movieId={42} />);

    expect(screen.getByRole("heading", { level: 1, name: "Bintang Timur" })).toBeInTheDocument();
    expect(screen.getByText(/Cahaya di ufuk timur\./)).toBeInTheDocument();
    expect(screen.getByText("2j 8m")).toBeInTheDocument();
    expect(screen.getByText("8.7")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Drama" })).toHaveAttribute(
      "href",
      "/explore?genre=18"
    );
    expect(screen.getByText("Sinta Dewi")).toBeInTheDocument();
    expect(screen.getByText("Raka Pratama")).toBeInTheDocument();
    expect(screen.getByText("Arya")).toBeInTheDocument();
  });

  it("renders error state and invokes refetch on retry", () => {
    const refetch = vi.fn();
    vi.spyOn(movieHooks, "useMovieDetail").mockReturnValue({
      data: undefined,
      isLoading: false,
      error: new Error("Server sibuk"),
      refetch,
    } as unknown as ReturnType<typeof movieHooks.useMovieDetail>);

    renderWithQuery(<MovieDetailView movieId={42} />);

    expect(screen.getByRole("alert")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Coba Lagi" }));
    expect(refetch).toHaveBeenCalledTimes(1);
  });
});
