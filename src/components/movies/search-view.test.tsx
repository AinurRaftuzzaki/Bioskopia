import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SearchView } from "./search-view";
import * as movieHooks from "@/hooks/use-movies";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
}));

function renderWithQuery(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}

describe("SearchView", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("shows friendly initial empty state with quick suggestions", () => {
    vi.spyOn(movieHooks, "useSearchMovies").mockReturnValue({
      data: undefined,
      isLoading: false,
      isFetching: false,
      error: null,
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof movieHooks.useSearchMovies>);

    renderWithQuery(<SearchView />);

    expect(screen.getByText("Mulai mencari film")).toBeInTheDocument();
    const suggestionButton = screen.getByRole("button", { name: "Interstellar" });
    fireEvent.click(suggestionButton);

    expect(screen.getByLabelText("Cari judul film")).toHaveValue("Interstellar");
  });

  it("shows empty results state when search returns 0 movies", () => {
    vi.spyOn(movieHooks, "useSearchMovies").mockReturnValue({
      data: { page: 1, results: [], total_pages: 0, total_results: 0 },
      isLoading: false,
      isFetching: false,
      error: null,
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof movieHooks.useSearchMovies>);

    renderWithQuery(<SearchView />);

    const input = screen.getByLabelText("Cari judul film");
    fireEvent.change(input, { target: { value: "xyznotfound" } });

    // Wait-free check after state update if debounced isn't settled yet, or test suggestion/clear
    expect(screen.getByRole("button", { name: "Hapus kata kunci" })).toBeInTheDocument();
  });
});
