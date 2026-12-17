const FEATURES = [
  {
    title: "Original HD & 4K Quality",
    description:
      "Get direct stream links in every resolution offered by the source, from 360p up to 1080p and 4K.",
  },
  {
    title: "Separated Stream Types",
    description:
      "Quickly filter between Video + Audio, Video Only, and Audio Only formats in one click.",
  },
  {
    title: "No Account Needed",
    description:
      "Paste any public link and extract download URLs immediately with zero sign-up required.",
  },
  {
    title: "Works on Every Device",
    description:
      "Fully responsive on desktop, tablet, and mobile browsers across Windows, macOS, Android, and iOS.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-20 space-y-6">
      <div className="space-y-2 text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          Why A2ZDownloader
        </span>
        <h2 className="text-2xl font-extrabold tracking-tight text-emerald-950 sm:text-3xl dark:text-emerald-50">
          Built for Speed &amp; Clarity
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {FEATURES.map((feat) => (
          <div
            key={feat.title}
            className="flex gap-4 rounded-2xl border border-emerald-200/80 bg-white p-5 shadow-xs transition hover:border-emerald-400/80 dark:border-emerald-900/70 dark:bg-[#0b1913] dark:hover:border-emerald-700"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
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
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-bold text-emerald-950 sm:text-base dark:text-emerald-50">
                {feat.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-emerald-800/75 dark:text-emerald-200/70">
                {feat.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
