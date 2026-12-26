import { NextRequest, NextResponse } from "next/server";
import { handleTmdbRouteError, parsePositiveInt } from "@/lib/tmdb/route-helper";
import { searchMovies } from "@/lib/tmdb/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const query = searchParams.get("query")?.trim() ?? "";

    if (!query) {
      return NextResponse.json({
        page: 1,
        results: [],
        total_pages: 0,
        total_results: 0,
      });
    }

    const page = parsePositiveInt(searchParams.get("page"), 1);
    const data = await searchMovies(query, page);
    return NextResponse.json(data);
  } catch (error) {
    return handleTmdbRouteError(error);
  }
}
