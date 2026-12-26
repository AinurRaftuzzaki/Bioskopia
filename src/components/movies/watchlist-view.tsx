"use client";

import Link from "next/link";
import { Bookmark, Compass, Heart, Trash2 } from "lucide-react";
import { useState } from "react";
import { MovieCard } from "@/components/movies/movie-card";
import { EmptyState } from "@/components/ui/empty-state";
import { useMovieLists } from "@/hooks/use-movie-lists";
import { FAVORITES_STORAGE_KEY, WATCHLIST_STORAGE_KEY } from "@/lib/storage/movie-lists";
import { cn } from "@/lib/utils/cn";

type ListTab = "watchlist" | "favorites";

export function WatchlistView() {
  const [activeTab, setActiveTab] = useState<ListTab>("watchlist");
  const { watchlist, favorites, clearList } = useMovieLists();

  const currentMovies = activeTab === "watchlist" ? watchlist : favorites;
  const currentStorageKey =
    activeTab === "watchlist" ? WATCHLIST_STORAGE_KEY : FAVORITES_STORAGE_KEY;

  return (
    <div className="w-full space-y-8 px-4 py-8 sm:px-6 lg:px-10 2xl:px-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-foreground text-2xl font-bold tracking-tight sm:text-3xl">
            Watchlist &amp; Favorit
          </h1>
          <p className="text-muted mt-1 text-sm sm:text-base">
            Daftar film yang kamu simpan secara lokal di perangkat ini.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="tablist"
            aria-label="Pilih daftar film"
            className="border-border bg-surface inline-flex rounded-full border p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "watchlist"}
              onClick={() => setActiveTab("watchlist")}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold transition-colors",
                activeTab === "watchlist"
                  ? "bg-accent text-accent-foreground"
                  : "text-muted hover:text-foreground"
              )}
            >
              <Bookmark className="h-4 w-4" aria-hidden="true" />
              <span>Watchlist ({watchlist.length})</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "favorites"}
              onClick={() => setActiveTab("favorites")}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold transition-colors",
                activeTab === "favorites"
                  ? "bg-accent text-accent-foreground"
                  : "text-muted hover:text-foreground"
              )}
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              <span>Favorit ({favorites.length})</span>
            </button>
          </div>

          {currentMovies.length > 0 && (
            <button
              type="button"
              onClick={() => clearList(currentStorageKey)}
              className="border-border bg-surface text-muted inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors hover:border-rose-500/40 hover:text-rose-500"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Hapus Semua</span>
            </button>
          )}
        </div>
      </div>

      {currentMovies.length === 0 ? (
        <EmptyState
          icon={
            activeTab === "watchlist" ? (
              <Bookmark className="h-7 w-7" aria-hidden="true" />
            ) : (
              <Heart className="h-7 w-7" aria-hidden="true" />
            )
          }
          title={
            activeTab === "watchlist" ? "Watchlist kamu masih kosong" : "Belum ada film favorit"
          }
          description={
            activeTab === "watchlist"
              ? "Klik ikon bookmark pada kartu film atau tombol Simpan ke Watchlist di halaman detail."
              : "Klik ikon hati pada kartu film atau tombol Tambah ke Favorit di halaman detail."
          }
          action={
            <Link
              href="/explore"
              className="bg-accent text-accent-foreground inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              Jelajah Film
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
          {currentMovies.map((movie, index) => (
            <MovieCard key={movie.id} movie={movie} priority={index < 5} />
          ))}
        </div>
      )}
    </div>
  );
}
