"use client";

import Link from "next/link";
import { useState } from "react";
import { useTheme } from "./ThemeProvider";

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-emerald-200/80 bg-white/90 backdrop-blur-md dark:border-emerald-900/60 dark:bg-[#06100b]/90">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 touch-manipulation">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm shadow-emerald-600/30 dark:bg-emerald-500 dark:text-emerald-950">
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3"
              />
            </svg>
          </div>
          <span className="text-lg font-bold tracking-tight text-emerald-950 dark:text-emerald-50">
            A2Z<span className="text-emerald-600 dark:text-emerald-400">Downloader</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-xs font-semibold text-emerald-900/80 sm:flex dark:text-emerald-200/80">
          <Link href="/#how-it-works" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
            How It Works
          </Link>
          <Link href="/#features" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
            Features
          </Link>
          <Link href="/#faq" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
            FAQ
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light and dark theme"
            className="inline-flex min-h-[38px] touch-manipulation items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3 py-2 text-xs font-semibold text-emerald-900 transition hover:bg-emerald-100 active:scale-95 dark:border-emerald-800/80 dark:bg-emerald-950/70 dark:text-emerald-100 dark:hover:bg-emerald-900/70"
          >
            {theme === "dark" ? (
              <>
                <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m8.66-10h-1M4.34 12h-1m15.07 6.07l-.71-.71M6.34 6.34l-.71-.71m12.73 0l-.71.71M6.34 17.66l-.71.71M12 8a4 4 0 100 8 4 4 0 000-8z" />
                </svg>
                <span>Light</span>
              </>
            ) : (
              <>
                <svg className="h-4 w-4 text-emerald-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
                </svg>
                <span>Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="inline-flex min-h-[38px] min-w-[38px] touch-manipulation items-center justify-center rounded-xl border border-emerald-200 bg-white text-emerald-900 transition hover:bg-emerald-50 sm:hidden dark:border-emerald-800/80 dark:bg-[#0b1913] dark:text-emerald-100"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex items-center justify-center gap-6 border-t border-emerald-200/70 bg-white px-4 py-3 text-xs font-semibold text-emerald-900 sm:hidden dark:border-emerald-900/60 dark:bg-[#06100b] dark:text-emerald-100">
          <Link href="/#how-it-works" onClick={() => setMenuOpen(false)} className="py-1 hover:text-emerald-600 dark:hover:text-emerald-400">
            How It Works
          </Link>
          <Link href="/#features" onClick={() => setMenuOpen(false)} className="py-1 hover:text-emerald-600 dark:hover:text-emerald-400">
            Features
          </Link>
          <Link href="/#faq" onClick={() => setMenuOpen(false)} className="py-1 hover:text-emerald-600 dark:hover:text-emerald-400">
            FAQ
          </Link>
        </nav>
      )}
    </header>
  );
}
