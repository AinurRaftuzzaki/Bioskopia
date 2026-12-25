import Link from "next/link";
import { Compass, Film, Search } from "lucide-react";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="border-border bg-surface relative overflow-hidden rounded-3xl border p-8 sm:p-12 lg:p-16">
        <div className="max-w-2xl space-y-6">
          <span className="bg-accent/10 text-accent inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold tracking-wide uppercase">
            <Film className="h-3.5 w-3.5" aria-hidden="true" />
            Bioskopia
          </span>

          <h1 className="text-foreground text-3xl font-bold tracking-tight sm:text-5xl">
            Temukan film favoritmu berikutnya.
          </h1>

          <p className="text-muted text-base leading-relaxed sm:text-lg">
            Jelajahi film trending, rating tertinggi, trailer resmi, serta simpan daftar tontonan
            dan favoritmu di satu tempat.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/explore"
              className="bg-accent text-accent-foreground inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-sm transition-opacity hover:opacity-90"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              Jelajah Film
            </Link>
            <Link
              href="/search"
              className="border-border bg-surface-elevated text-foreground hover:bg-border/40 inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-colors"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              Cari Film
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
