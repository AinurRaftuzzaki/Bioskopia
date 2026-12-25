import Link from "next/link";
import { Film } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-border bg-surface/60 border-t">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm space-y-3">
            <Link href="/" className="inline-flex items-center gap-2 font-bold tracking-tight">
              <span className="bg-accent text-accent-foreground flex h-8 w-8 items-center justify-center rounded-lg">
                <Film className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-foreground text-lg">
                Bioskop<span className="text-accent">ia</span>
              </span>
            </Link>
            <p className="text-muted text-sm leading-relaxed">
              Jelajahi film trending, rating tertinggi, trailer, dan kelola daftar tontonan
              pribadimu dengan cepat dan nyaman.
            </p>
          </div>

          <nav aria-label="Navigasi footer" className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm">
            <Link href="/" className="text-muted hover:text-foreground transition-colors">
              Beranda
            </Link>
            <Link href="/explore" className="text-muted hover:text-foreground transition-colors">
              Jelajah Film
            </Link>
            <Link href="/search" className="text-muted hover:text-foreground transition-colors">
              Pencarian
            </Link>
            <Link href="/watchlist" className="text-muted hover:text-foreground transition-colors">
              Watchlist &amp; Favorit
            </Link>
          </nav>
        </div>

        <div className="border-border mt-8 flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="The Movie Database (TMDB)"
              className="border-border bg-surface-elevated inline-flex items-center gap-2 rounded-md border px-2.5 py-1 text-xs font-semibold tracking-wider text-sky-600 transition-opacity hover:opacity-80 dark:text-sky-400"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <circle cx="12" cy="12" r="10" fill="currentColor" fillOpacity="0.18" />
                <path
                  d="M7 9h10M12 9v7"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
              <span>TMDB</span>
            </a>
            <p className="text-muted text-xs leading-relaxed">
              Produk ini menggunakan API TMDB tetapi tidak didukung atau disertifikasi oleh TMDB.
            </p>
          </div>

          <p className="text-muted text-xs">&copy; 2026 Bioskopia. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
