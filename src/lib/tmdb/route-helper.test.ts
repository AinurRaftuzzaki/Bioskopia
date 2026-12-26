import { describe, expect, it } from "vitest";
import { handleTmdbRouteError, parsePositiveInt } from "./route-helper";
import { TmdbApiError } from "./server";

describe("route-helper", () => {
  it("parses positive integers and falls back otherwise", () => {
    expect(parsePositiveInt("3", 1)).toBe(3);
    expect(parsePositiveInt("0", 1)).toBe(1);
    expect(parsePositiveInt("-5", 1)).toBe(1);
    expect(parsePositiveInt("abc", 1)).toBe(1);
    expect(parsePositiveInt(null, 2)).toBe(2);
  });

  it("formats TmdbApiError with Retry-After header when present", async () => {
    const response = handleTmdbRouteError(
      new TmdbApiError(429, "RATE_LIMITED", "Too many requests", 4)
    );
    const body = await response.json();

    expect(response.status).toBe(429);
    expect(response.headers.get("Retry-After")).toBe("4");
    expect(body).toEqual({
      error: {
        code: "RATE_LIMITED",
        message: "Too many requests",
        status: 429,
        retryAfter: 4,
      },
    });
  });

  it("formats unknown errors as 500 INTERNAL_ERROR", async () => {
    const response = handleTmdbRouteError(new Error("Unexpected"));
    const body = await response.json();

    expect(response.status).toBe(500);
    expect(body.error.code).toBe("INTERNAL_ERROR");
  });
});
