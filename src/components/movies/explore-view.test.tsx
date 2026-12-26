import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ExploreView } from "./explore-view";
import * as movieHooks from "@/hooks/use-movies";
import type { TmdbMovie } from "@/types/tmdb";

const replaceMock = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: replaceMock }),
  useSearchParams: () => new URLSearchParams(),
}));

const SAMPLE_MOVIE: TmdbMovie = {
  id: 500,
  title: "Layar Perak",
  original_title: "Layar Perak",
  overview: "Drama sinema klasik.",
  poster_path: "/500.jpg",
  backdrop_path: "/b500.jpg",
  release_date: "2024-03-10",
  vote_average: 8.1,
  vote_count: 200,
  popularity: 88,
  genre_ids: [18],
  adult: false,
  original_language: "id",
  video: false,
};

function renderWithQuery(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}

describe("ExploreView", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    replaceMock.mockReset();
  });

  it("renders filter controls and updates URL query on filter change", () => {
    vi.spyOn(movieHooks, "useMovieGenres").mockReturnValue({
      data: { genres: [{ id: 28, name: "Action" }] },
      isLoading: false,
    } as unknown as ReturnType<typeof movieHooks.useMovieGenres>);

    vi.spyOn(movieHooks, "useDiscoverMoviesInfinite").mockReturnValue({
      data: {
        pages: [{ page: 1, results: [], total_pages: 0, total_results: 0 }],
      },
      isLoading: false,
      error: null,
      hasNextPage: false,
      isFetchingNextPage: false,
      isFetchNextPageError: false,
      fetchNextPage: vi.fn(),
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof movieHooks.useDiscoverMoviesInfinite>);

    renderWithQuery(<ExploreView />);

    expect(screen.getByLabelText("Genre")).toBeInTheDocument();
    expect(screen.getByLabelText("Tahun Rilis")).toBeInTheDocument();
    expect(screen.getByLabelText("Rating Minimum")).toBeInTheDocument();
    expect(screen.getByLabelText("Urutkan Berdasarkan")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Genre"), { target: { value: "28" } });
    expect(replaceMock).toHaveBeenCalledWith("/explore?genre=28", { scroll: false });
  });

  it("deduplicates movies across pages and triggers fetchNextPage", () => {
    const fetchNextPage = vi.fn();

    vi.spyOn(movieHooks, "useMovieGenres").mockReturnValue({
      data: { genres: [] },
      isLoading: false,
    } as unknown as ReturnType<typeof movieHooks.useMovieGenres>);

    vi.spyOn(movieHooks, "useDiscoverMoviesInfinite").mockReturnValue({
      data: {
        pages: [
          { page: 1, results: [SAMPLE_MOVIE], total_pages: 2, total_results: 2 },
          { page: 2, results: [SAMPLE_MOVIE], total_pages: 2, total_results: 2 },
        ],
      },
      isLoading: false,
      error: null,
      hasNextPage: true,
      isFetchingNextPage: false,
      isFetchNextPageError: false,
      fetchNextPage,
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof movieHooks.useDiscoverMoviesInfinite>);

    renderWithQuery(<ExploreView />);

    expect(screen.getAllByText("Layar Perak")).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: "Muat Lebih Banyak" }));
    expect(fetchNextPage).toHaveBeenCalledTimes(1);
  });
});
