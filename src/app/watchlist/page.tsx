import type { Metadata } from "next";
import { WatchlistView } from "@/components/movies/watchlist-view";

export const metadata: Metadata = {
  title: "Watchlist & Favorit",
  description: "Kelola daftar tontonan dan film favoritmu di Bioskopia.",
};

export default function WatchlistPage() {
  return <WatchlistView />;
}
