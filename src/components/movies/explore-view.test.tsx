import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ExploreView } from "./explore-view";
import * as movieHooks from "@/hooks/use-movies";

const replaceMock = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: replaceMock }),
  useSearchParams: () => new URLSearchParams(),
}));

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
});
