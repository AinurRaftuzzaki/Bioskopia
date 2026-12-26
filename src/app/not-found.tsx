import Link from "next/link";
import { Film, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] w-full flex-col items-center justify-center px-4 py-16 text-center">
      <div className="bg-accent/10 text-accent mb-4 flex h-16 w-16 items-center justify-center rounded-2xl">
        <Film className="h-8 w-8" aria-hidden="true" />
      </div>
      <h1 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl">
        404 — Halaman Tidak Ditemukan
      </h1>
      <p className="text-muted mt-2 max-w-md text-sm sm:text-base">
        Halaman yang kamu cari tidak tersedia atau telah dipindahkan.
      </p>
      <Link
        href="/"
        className="bg-accent text-accent-foreground mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-sm transition-opacity hover:opacity-90"
      >
        <Home className="h-4 w-4" aria-hidden="true" />
        <span>Kembali ke Beranda</span>
      </Link>
    </div>
  );
}
