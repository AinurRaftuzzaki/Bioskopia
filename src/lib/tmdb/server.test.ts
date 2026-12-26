import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fetchFromTmdb, TmdbApiError } from "./server";

describe("fetchFromTmdb", () => {
  const originalApiKey = process.env.TMDB_API_KEY;

  beforeEach(() => {
    process.env.TMDB_API_KEY = "test-secret-key";
  });

  afterEach(() => {
    vi.restoreAllMocks();
    if (originalApiKey === undefined) {
      delete process.env.TMDB_API_KEY;
    } else {
      process.env.TMDB_API_KEY = originalApiKey;
    }
  });

  it("throws MISSING_API_KEY when TMDB_API_KEY is not configured", async () => {
    delete process.env.TMDB_API_KEY;

    await expect(fetchFromTmdb("/movie/popular")).rejects.toMatchObject({
      status: 503,
      code: "MISSING_API_KEY",
    });
  });

  it("retries on 429 rate limit and succeeds when subsequent attempt passes", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(null, {
          status: 429,
          headers: { "retry-after": "0" },
        })
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ page: 1, results: [] }), {
          status: 200,
          headers: { "content-type": "application/json" },
        })
      );

    const data = await fetchFromTmdb<{ page: number; results: unknown[] }>(
      "/movie/popular",
      { page: 1 },
      { retries: 1, baseDelayMs: 1 }
    );

    expect(data).toEqual({ page: 1, results: [] });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("throws RATE_LIMITED when 429 persists after retries", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(null, {
        status: 429,
        headers: { "retry-after": "2" },
      })
    );

    await expect(
      fetchFromTmdb("/movie/popular", {}, { retries: 1, baseDelayMs: 1 })
    ).rejects.toMatchObject({
      status: 429,
      code: "RATE_LIMITED",
      retryAfter: 2,
    });
  });

  it("does not retry on 404 NOT_FOUND", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(null, {
        status: 404,
      })
    );

    await expect(
      fetchFromTmdb("/movie/99999999", {}, { retries: 2, baseDelayMs: 1 })
    ).rejects.toBeInstanceOf(TmdbApiError);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
