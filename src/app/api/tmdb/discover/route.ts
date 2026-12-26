import { NextRequest, NextResponse } from "next/server";
import { handleTmdbRouteError, parsePositiveInt } from "@/lib/tmdb/route-helper";
import { discoverMovies } from "@/lib/tmdb/server";
import type { DiscoverSortOption } from "@/types/tmdb";

const VALID_SORT_OPTIONS = new Set<DiscoverSortOption>([
  "popularity.desc",
  "vote_average.desc",
  "primary_release_date.desc",
  "revenue.desc",
]);

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const page = parsePositiveInt(searchParams.get("page"), 1);
    const genre = searchParams.get("genre")?.trim() || undefined;

    const yearRaw = searchParams.get("year");
    const yearParsed = yearRaw ? Number.parseInt(yearRaw, 10) : undefined;
    const year =
      yearParsed !== undefined && Number.isFinite(yearParsed) && yearParsed >= 1900
        ? yearParsed
        : undefined;

    const ratingRaw = searchParams.get("minRating");
    const ratingParsed = ratingRaw ? Number.parseFloat(ratingRaw) : undefined;
    const minRating =
      ratingParsed !== undefined &&
      Number.isFinite(ratingParsed) &&
      ratingParsed >= 0 &&
      ratingParsed <= 10
        ? ratingParsed
        : undefined;

    const sortParam = searchParams.get("sortBy") as DiscoverSortOption | null;
    const sortBy = sortParam && VALID_SORT_OPTIONS.has(sortParam) ? sortParam : "popularity.desc";

    const data = await discoverMovies({ page, genre, year, minRating, sortBy });
    return NextResponse.json(data);
  } catch (error) {
    return handleTmdbRouteError(error);
  }
}
