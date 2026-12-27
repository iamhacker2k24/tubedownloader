const PLATFORM_GUIDES = [
  {
    title: "YouTube Video & Audio Downloader",
    description:
      "Extract direct YouTube download links in 360p, 720p, 1080p Full HD, and 4K, or grab standalone audio-only streams without installing any browser extension.",
  },
  {
    title: "Instagram Reels & Video Downloader",
    description:
      "Save public Instagram Reels, video posts, and clips in their original MP4 resolution directly to your phone gallery or desktop downloads folder.",
  },
  {
    title: "Facebook, X (Twitter) & Threads Saver",
    description:
      "Paste any public Facebook Watch video, X/Twitter post, or Threads clip URL to view all available SD and HD stream qualities in seconds.",
  },
  {
    title: "TikTok, LinkedIn, TeraBox & 25+ Platforms",
    description:
      "One fast online tool for TikTok, Reddit, Vimeo, Pinterest, Snapchat, Telegram, SoundCloud, Spotify, Twitch, Dailymotion, and more.",
  },
];

export function SeoContentSection() {
  return (
    <section
      aria-label="About A2ZDownloader"
      className="space-y-6 rounded-2xl border border-emerald-200/80 bg-white p-6 shadow-xs sm:p-8 dark:border-emerald-900/70 dark:bg-[#0b1913]"
    >
      <div className="space-y-2">
        <h2 className="text-xl font-extrabold tracking-tight text-emerald-950 sm:text-2xl dark:text-emerald-50">
          Free Online All-Video &amp; Audio Downloader
        </h2>
        <p className="text-xs leading-relaxed text-emerald-800/80 sm:text-sm dark:text-emerald-200/75">
          A2ZDownloader lets you paste any public media link and instantly
          view every downloadable format—including combined{" "}
          <strong>Video + Audio (MP4)</strong>, high-bitrate{" "}
          <strong>Video Only</strong>, and standalone{" "}
          <strong>Audio Only</strong> streams. Built for speed on mobile and
          desktop browsers across Windows, macOS, Android, and iOS with no
          account or app required.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {PLATFORM_GUIDES.map((guide) => (
          <div
            key={guide.title}
            className="rounded-xl border border-emerald-100 bg-emerald-50/40 p-4 dark:border-emerald-900/50 dark:bg-[#06100b]/70"
          >
            <h3 className="text-sm font-bold text-emerald-950 dark:text-emerald-50">
              {guide.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-emerald-800/75 dark:text-emerald-200/70">
              {guide.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
