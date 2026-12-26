import { NextRequest, NextResponse } from "next/server";
import { handleTmdbRouteError, parsePositiveInt } from "@/lib/tmdb/route-helper";
import { getMoviesByCategory } from "@/lib/tmdb/server";
import type { MovieListCategory } from "@/types/tmdb";

const VALID_CATEGORIES = new Set<MovieListCategory>([
  "trending",
  "popular",
  "top_rated",
  "upcoming",
  "now_playing",
]);

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const categoryParam = (searchParams.get("category") ?? "popular") as MovieListCategory;

    if (!VALID_CATEGORIES.has(categoryParam)) {
      return NextResponse.json(
        {
          error: {
            code: "INVALID_CATEGORY",
            message: "Kategori film tidak valid.",
            status: 400,
          },
        },
        { status: 400 }
      );
    }

    const page = parsePositiveInt(searchParams.get("page"), 1);
    const data = await getMoviesByCategory(categoryParam, page);
    return NextResponse.json(data);
  } catch (error) {
    return handleTmdbRouteError(error);
  }
}
