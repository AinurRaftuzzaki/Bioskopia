import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GET } from "./route";
import * as serverClient from "@/lib/tmdb/server";

describe("GET /api/tmdb/movies", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns 400 when category is invalid", async () => {
    const request = new NextRequest("http://localhost:3000/api/tmdb/movies?category=invalid");
    const response = await GET(request);
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.error.code).toBe("INVALID_CATEGORY");
  });

  it("returns 200 with movies payload for valid category", async () => {
    const mockData = { page: 1, results: [], total_pages: 1, total_results: 0 };
    vi.spyOn(serverClient, "getMoviesByCategory").mockResolvedValue(mockData);

    const request = new NextRequest(
      "http://localhost:3000/api/tmdb/movies?category=trending&page=2"
    );
    const response = await GET(request);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toEqual(mockData);
    expect(serverClient.getMoviesByCategory).toHaveBeenCalledWith("trending", 2);
  });

  it("forwards 429 status and Retry-After header when rate limited", async () => {
    vi.spyOn(serverClient, "getMoviesByCategory").mockRejectedValue(
      new serverClient.TmdbApiError(429, "RATE_LIMITED", "Rate limited", 5)
    );

    const request = new NextRequest("http://localhost:3000/api/tmdb/movies?category=popular");
    const response = await GET(request);
    const body = await response.json();

    expect(response.status).toBe(429);
    expect(response.headers.get("Retry-After")).toBe("5");
    expect(body.error.code).toBe("RATE_LIMITED");
  });
});
