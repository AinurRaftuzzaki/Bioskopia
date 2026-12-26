# Bioskopia

Aplikasi penjelajah film modern berbasis **Next.js App Router**, **TypeScript (strict)**, **Tailwind CSS**, **Framer Motion**, dan **TanStack Query**, terintegrasi dengan **TMDB API** melalui server-side proxy route handlers.

## Fitur Utama

- **Beranda Sinematik**: Hero banner film trending dengan pergantian slide serta baris film horizontal (_Sedang Trending_, _Populer Saat Ini_, _Rating Tertinggi_, _Segera Tayang_).
- **Pencarian Instan**: Pencarian film dengan _debounce_ 350ms, saran kata kunci cepat, paginasi, dan state kosong yang ramah.
- **Jelajah & Infinite Scroll**: Filter katalog film berdasarkan genre, tahun rilis, rating minimum, dan urutan, dilengkapi _infinite scroll_ (`IntersectionObserver`) dan deduplikasi halaman.
- **Detail Film Lengkap**: Backdrop, poster, sinopsis, genre, durasi, rating, sutradara, daftar pemeran, modal trailer YouTube, dan rekomendasi film serupa.
- **Watchlist & Favorit**: Penyimpanan lokal (`localStorage`) tersinkronisasi di seluruh halaman, dilengkapi halaman khusus `/watchlist`.
- **Tema Light/Dark & Aksesibilitas**: Pergantian tema tanpa kedipan (FOUC), navigasi keyboard, indikator fokus jelas, `next/image` teroptimasi (AVIF/WebP + lazy loading), serta `MotionConfig reducedMotion="user"`.

## Tech Stack

- **Framework**: Next.js (App Router) + React 19 + TypeScript (`strict`, `noUncheckedIndexedAccess`)
- **Styling**: Tailwind CSS v4
- **Animasi**: Framer Motion
- **Data Fetching & Caching**: TanStack Query (`@tanstack/react-query`)
- **Testing**: Vitest + React Testing Library
- **Lint & Format**: ESLint + Prettier (`prettier-plugin-tailwindcss`)

## Struktur Folder

```text
src/
├── app/
│   ├── api/tmdb/          # Route handler proxy TMDB (server-only API key)
│   ├── explore/           # Halaman jelajah + filter + infinite scroll
│   ├── movies/[id]/       # Halaman detail film
│   ├── search/            # Halaman pencarian debounced
│   ├── watchlist/         # Halaman watchlist & favorit
│   ├── layout.tsx         # Root layout, metadata, providers
│   └── page.tsx           # Halaman beranda
├── components/
│   ├── layout/            # Navbar, Footer, ThemeToggle
│   ├── movies/            # HeroBanner, MovieCard, MovieRow, TrailerModal, dll.
│   ├── providers/         # ThemeProvider, MotionProvider, QueryProvider
│   └── ui/                # Skeleton, ErrorState, EmptyState, PageTransition
├── hooks/                 # Custom hooks (useMovies, useDebounce, useMovieLists, dll.)
├── lib/
│   ├── storage/           # Utilitas localStorage watchlist & favorit
│   ├── tmdb/              # Server client (retry/rate-limit), client fetcher, image/video helper
│   └── utils/             # Utilitas umum & format
└── types/                 # Definisi tipe TypeScript TMDB & API
```

## Menjalankan di Lokal

1. **Clone & install dependensi**:

   ```bash
   npm install
   ```

2. **Konfigurasi environment variable**:
   Salin `.env.example` menjadi `.env.local`, lalu isi dengan API Key TMDB kamu:

   ```bash
   cp .env.example .env.local
   ```

   ```env
   TMDB_API_KEY=your_tmdb_api_key_here
   ```

   > `TMDB_API_KEY` hanya dibaca di server (route handler) dan tidak pernah diekspos ke client.

3. **Jalankan server development**:
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000).

## Skrip yang Tersedia

- `npm run dev` — Menjalankan server development Next.js
- `npm run build` — Membuat build produksi
- `npm run start` — Menjalankan server produksi
- `npm run lint` — Menjalankan ESLint
- `npm run typecheck` — Menjalankan `tsc --noEmit`
- `npm run format` / `npm run format:check` — Format / cek format Prettier
- `npm test` — Menjalankan seluruh unit & component test dengan Vitest

## Deploy ke Vercel

1. Push repositori ke GitHub/GitLab/Bitbucket.
2. Impor proyek di [Vercel](https://vercel.com/new).
3. Tambahkan Environment Variable di pengaturan proyek Vercel:
   - `TMDB_API_KEY` = API key TMDB kamu
   - (Opsional) `NEXT_PUBLIC_SITE_URL` = URL domain produksi (mis. `https://bioskopia.vercel.app`) untuk `sitemap.xml` dan `robots.txt`.
4. Klik **Deploy**.

## Atribusi

Produk ini menggunakan API TMDB tetapi tidak didukung atau disertifikasi oleh [The Movie Database (TMDB)](https://www.themoviedb.org/).
