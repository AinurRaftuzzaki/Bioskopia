import { NextRequest, NextResponse } from "next/server";
import { handleTmdbRouteError } from "@/lib/tmdb/route-helper";
import { getMovieDetail } from "@/lib/tmdb/server";

export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const movieId = Number.parseInt(id, 10);

    if (!Number.isFinite(movieId) || movieId <= 0) {
      return NextResponse.json(
        {
          error: {
            code: "INVALID_MOVIE_ID",
            message: "ID film tidak valid.",
            status: 400,
          },
        },
        { status: 400 }
      );
    }

    const data = await getMovieDetail(movieId);
    return NextResponse.json(data);
  } catch (error) {
    return handleTmdbRouteError(error);
  }
}
