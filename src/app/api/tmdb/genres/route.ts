import { NextResponse } from "next/server";
import { handleTmdbRouteError } from "@/lib/tmdb/route-helper";
import { getMovieGenres } from "@/lib/tmdb/server";

export async function GET() {
  try {
    const data = await getMovieGenres();
    return NextResponse.json(data);
  } catch (error) {
    return handleTmdbRouteError(error);
  }
}
