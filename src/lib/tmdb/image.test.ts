import { describe, expect, it } from "vitest";
import { getTmdbImageUrl } from "./image";

describe("getTmdbImageUrl", () => {
  it("returns null when path is null, undefined, or empty", () => {
    expect(getTmdbImageUrl(null)).toBeNull();
    expect(getTmdbImageUrl(undefined)).toBeNull();
    expect(getTmdbImageUrl("")).toBeNull();
  });

  it("builds a full TMDB image URL with default and custom sizes", () => {
    expect(getTmdbImageUrl("/poster.jpg")).toBe("https://image.tmdb.org/t/p/w500/poster.jpg");
    expect(getTmdbImageUrl("backdrop.jpg", "w1280")).toBe(
      "https://image.tmdb.org/t/p/w1280/backdrop.jpg"
    );
  });
});
