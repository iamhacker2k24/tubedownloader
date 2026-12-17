import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-emerald-200/80 bg-white dark:border-emerald-900/60 dark:bg-[#06100b]">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <div className="col-span-2 space-y-3 sm:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white dark:bg-emerald-500 dark:text-emerald-950">
                <svg
                  className="h-4 w-4"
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
              <span className="text-base font-bold tracking-tight text-emerald-950 dark:text-emerald-50">
                A2Z
                <span className="text-emerald-600 dark:text-emerald-400">
                  Downloader
                </span>
              </span>
            </Link>
            <p className="max-w-xs text-xs leading-relaxed text-emerald-800/75 dark:text-emerald-300/70">
              Fast, reliable video and audio link extraction across 35+
              platforms for educational and reference use.
            </p>
          </div>

          <div className="space-y-2.5 pl-3 sm:pl-0">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-950 dark:text-emerald-100">
              Product
            </h3>
            <ul className="space-y-2 text-xs text-emerald-800/80 dark:text-emerald-300/75">
              <li>
                <Link
                  href="/"
                  className="inline-block py-0.5 transition hover:text-emerald-600 dark:hover:text-emerald-400"
                >
                  Video Downloader
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="inline-block py-0.5 transition hover:text-emerald-600 dark:hover:text-emerald-400"
                >
                  FAQ &amp; Help
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-950 dark:text-emerald-100">
              Legal
            </h3>
            <ul className="space-y-2 text-xs text-emerald-800/80 dark:text-emerald-300/75">
              <li>
                <Link
                  href="/privacy"
                  className="inline-block py-0.5 transition hover:text-emerald-600 dark:hover:text-emerald-400"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="inline-block py-0.5 transition hover:text-emerald-600 dark:hover:text-emerald-400"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/dmca"
                  className="inline-block py-0.5 transition hover:text-emerald-600 dark:hover:text-emerald-400"
                >
                  DMCA &amp; Copyright
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-emerald-200/70 pt-6 text-xs text-emerald-700/80 sm:flex-row dark:border-emerald-900/50 dark:text-emerald-400/70">
          <p>&copy; 2026 A2ZDownloader. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy"
              className="transition hover:text-emerald-600 dark:hover:text-emerald-300"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="transition hover:text-emerald-600 dark:hover:text-emerald-300"
            >
              Terms
            </Link>
            <Link
              href="/dmca"
              className="transition hover:text-emerald-600 dark:hover:text-emerald-300"
            >
              DMCA
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
