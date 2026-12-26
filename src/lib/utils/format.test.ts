import { describe, expect, it } from "vitest";
import { formatRating, formatReleaseYear, formatRuntime } from "./format";

describe("format utilities", () => {
  it("formats release year or returns TBA", () => {
    expect(formatReleaseYear("2025-11-14")).toBe("2025");
    expect(formatReleaseYear("")).toBe("TBA");
    expect(formatReleaseYear(null)).toBe("TBA");
  });

  it("formats vote average or returns N/A", () => {
    expect(formatRating(8.456)).toBe("8.5");
    expect(formatRating(0)).toBe("N/A");
    expect(formatRating(null)).toBe("N/A");
  });

  it("formats runtime in hours and minutes", () => {
    expect(formatRuntime(135)).toBe("2j 15m");
    expect(formatRuntime(120)).toBe("2j");
    expect(formatRuntime(45)).toBe("45m");
    expect(formatRuntime(null)).toBe("—");
  });
});
