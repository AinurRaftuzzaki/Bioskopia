import { afterEach, describe, expect, it, vi } from "vitest";
import {
  ClientApiError,
  fetchDiscoverMovies,
  fetchMovieDetail,
  fetchMoviesByCategory,
  fetchSearchMovies,
} from "./client";

describe("TMDB client fetchers", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("fetches movies by category, search, discover, and detail", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockImplementation(() =>
      Promise.resolve(
        new Response(JSON.stringify({ page: 1, results: [], total_pages: 1, total_results: 0 }), {
          status: 200,
          headers: { "content-type": "application/json" },
        })
      )
    );

    await fetchMoviesByCategory("trending", 2);
    expect(fetchMock).toHaveBeenCalledWith("/api/tmdb/movies?category=trending&page=2", {
      signal: undefined,
    });

    await fetchSearchMovies("dune", 1);
    expect(fetchMock).toHaveBeenCalledWith("/api/tmdb/search?query=dune&page=1", {
      signal: undefined,
    });

    await fetchDiscoverMovies({ page: 3, genre: "28", year: 2025, minRating: 7 });
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/tmdb/discover?page=3&genre=28&year=2025&minRating=7",
      { signal: undefined }
    );

    await fetchMovieDetail(550);
    expect(fetchMock).toHaveBeenCalledWith("/api/tmdb/movies/550", { signal: undefined });
  });

  it("throws ClientApiError with parsed payload on non-OK response", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          error: {
            code: "RATE_LIMITED",
            message: "Terlalu banyak permintaan",
            status: 429,
            retryAfter: 3,
          },
        }),
        { status: 429, headers: { "content-type": "application/json" } }
      )
    );

    await expect(fetchMoviesByCategory("popular")).rejects.toMatchObject({
      name: "ClientApiError",
      status: 429,
      code: "RATE_LIMITED",
      message: "Terlalu banyak permintaan",
      retryAfter: 3,
    });

    await expect(fetchMoviesByCategory("popular")).rejects.toBeInstanceOf(ClientApiError);
  });
});
