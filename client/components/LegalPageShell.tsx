import type { ReactNode } from "react";
import Link from "next/link";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface LegalPageShellProps {
  title: string;
  updatedAt: string;
  children: ReactNode;
}

export function LegalPageShell({
  title,
  updatedAt,
  children,
}: LegalPageShellProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 transition hover:text-emerald-500 dark:text-emerald-400"
        >
          <span>&larr;</span>
          <span>Back to Downloader</span>
        </Link>

        <article className="mt-5 rounded-2xl border border-emerald-200/80 bg-white p-6 shadow-sm sm:p-8 dark:border-emerald-900/70 dark:bg-[#0b1913]">
          <header className="border-b border-emerald-200/70 pb-5 dark:border-emerald-900/60">
            <h1 className="text-2xl font-extrabold tracking-tight text-emerald-950 sm:text-3xl dark:text-emerald-50">
              {title}
            </h1>
            <p className="mt-1.5 text-xs text-emerald-700/80 dark:text-emerald-300/70">
              Last updated: {updatedAt}
            </p>
          </header>

          <div className="mt-6 space-y-6 text-sm leading-relaxed text-emerald-900/85 dark:text-emerald-100/80">
            {children}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
