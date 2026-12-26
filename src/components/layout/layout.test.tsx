import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Footer } from "./footer";
import { Navbar } from "./navbar";
import { THEME_STORAGE_KEY, ThemeProvider } from "@/components/providers/theme-provider";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

describe("Layout components", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.className = "";
  });

  it("renders Navbar links, skip link, and toggles theme", () => {
    render(
      <ThemeProvider>
        <Navbar />
      </ThemeProvider>
    );

    expect(screen.getByText("Lewati ke konten utama")).toHaveAttribute("href", "#main-content");
    expect(screen.getByRole("link", { name: "Beranda" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Jelajah" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Cari" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Watchlist" })).toBeInTheDocument();

    const toggleButton = screen.getByRole("button", { name: /Ubah ke mode/i });
    expect(document.documentElement).toHaveClass("dark");

    fireEvent.click(toggleButton);
    expect(document.documentElement).not.toHaveClass("dark");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
  });

  it("toggles mobile navigation menu", async () => {
    render(
      <ThemeProvider>
        <Navbar />
      </ThemeProvider>
    );

    const menuButton = screen.getByRole("button", { name: "Buka menu navigasi" });
    fireEvent.click(menuButton);

    expect(screen.getByRole("navigation", { name: "Navigasi seluler" })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() => {
      expect(
        screen.queryByRole("navigation", { name: "Navigasi seluler" })
      ).not.toBeInTheDocument();
    });
  });

  it("renders Footer with TMDB attribution", () => {
    render(<Footer />);

    expect(
      screen.getByText(
        "Produk ini menggunakan API TMDB tetapi tidak didukung atau disertifikasi oleh TMDB."
      )
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "The Movie Database (TMDB)" })).toHaveAttribute(
      "href",
      "https://www.themoviedb.org/"
    );
  });
});
