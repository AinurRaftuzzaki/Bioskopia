import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { MotionProvider } from "@/components/providers/motion-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://bioskopia.vercel.app"),
  title: {
    default: "Bioskopia — Penjelajah Film Modern",
    template: "%s | Bioskopia",
  },
  description:
    "Jelajahi film trending, rating tertinggi, trailer, dan kelola daftar tontonan pribadimu dengan TMDB API.",
  openGraph: {
    title: "Bioskopia — Penjelajah Film Modern",
    description:
      "Jelajahi film trending, rating tertinggi, trailer, dan kelola daftar tontonan pribadimu.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bioskopia — Penjelajah Film Modern",
    description:
      "Jelajahi film trending, rating tertinggi, trailer, dan kelola daftar tontonan pribadimu.",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem("bioskopia-theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = stored === "light" || stored === "dark" ? stored : (prefersDark ? "dark" : "light");
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    document.documentElement.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-background text-foreground flex min-h-full flex-col">
        <ThemeProvider>
          <MotionProvider>
            <QueryProvider>
              <Suspense
                fallback={
                  <header className="border-border/80 bg-background/80 sticky top-0 z-40 h-16 w-full border-b" />
                }
              >
                <Navbar />
              </Suspense>
              <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
                {children}
              </main>
              <Footer />
            </QueryProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
