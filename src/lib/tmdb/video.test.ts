import { describe, expect, it } from "vitest";
import { pickBestTrailer } from "./video";
import type { TmdbVideo } from "@/types/tmdb";

function makeVideo(overrides: Partial<TmdbVideo>): TmdbVideo {
  return {
    id: "1",
    key: "abc123",
    name: "Video",
    site: "YouTube",
    size: 1080,
    type: "Clip",
    official: false,
    published_at: "2025-01-01",
    ...overrides,
  };
}

describe("pickBestTrailer", () => {
  it("prioritizes official YouTube Trailer over teaser or unofficial trailer", () => {
    const videos = [
      makeVideo({ id: "1", key: "teaser", type: "Teaser", official: true }),
      makeVideo({ id: "2", key: "unofficial", type: "Trailer", official: false }),
      makeVideo({ id: "3", key: "official", type: "Trailer", official: true }),
    ];

    expect(pickBestTrailer(videos)?.key).toBe("official");
  });

  it("returns null when no YouTube videos are available", () => {
    const videos = [makeVideo({ site: "Vimeo", type: "Trailer", official: true })];
    expect(pickBestTrailer(videos)).toBeNull();
    expect(pickBestTrailer([])).toBeNull();
  });
});
