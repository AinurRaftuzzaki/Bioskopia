import { NextResponse } from "next/server";
import { TmdbApiError } from "@/lib/tmdb/server";
import type { ApiErrorPayload } from "@/types/tmdb";

export function handleTmdbRouteError(error: unknown): NextResponse<ApiErrorPayload> {
  if (error instanceof TmdbApiError) {
    const headers: HeadersInit = {};
    if (error.retryAfter !== undefined) {
      headers["Retry-After"] = String(error.retryAfter);
    }

    return NextResponse.json(
      {
        error: {
          code: error.code,
          message: error.message,
          status: error.status,
          ...(error.retryAfter !== undefined ? { retryAfter: error.retryAfter } : {}),
        },
      },
      { status: error.status, headers }
    );
  }

  return NextResponse.json(
    {
      error: {
        code: "INTERNAL_ERROR",
        message: "Terjadi kesalahan internal pada server.",
        status: 500,
      },
    },
    { status: 500 }
  );
}

export function parsePositiveInt(value: string | null, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}
