import { PlatformIcon } from "./PlatformIcon";

const PLATFORMS = [
  "YouTube",
  "Instagram",
  "Facebook",
  "X / Twitter",
  "Threads",
  "LinkedIn",
  "TeraBox",
  "Spotify",
  "TikTok",
  "Reddit",
  "Vimeo",
  "Pinterest",
  "Snapchat",
  "Telegram",
  "SoundCloud",
  "Apple Music",
  "Amazon Music",
  "Twitch",
  "Dailymotion",
  "Google Drive",
  "Netflix",
  "Hotstar",
  "JioCinema",
  "JioSaavn",
  "SonyLIV",
  "ZEE5",
  "MX Player",
  "ShareChat",
  "Moj",
  "Josh",
  "Chingari",
  "Quora",
  "Tumblr",
  "Blogger",
  "Archive.org",
];

function PlatformPill({ name }: { name: string }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-emerald-900 shadow-xs dark:border-emerald-800/80 dark:bg-[#0b1913] dark:text-emerald-100">
      <PlatformIcon name={name} />
      <span>{name}</span>
    </span>
  );
}

export function SupportedPlatforms() {
  return (
    <section aria-label="Supported platforms" className="w-full space-y-2">
      <div className="relative overflow-hidden rounded-2xl border border-emerald-200/80 bg-emerald-50/50 py-3 dark:border-emerald-900/60 dark:bg-[#091510]">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#f7fbf8] to-transparent dark:from-[#06100b]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#f7fbf8] to-transparent dark:from-[#06100b]" />

        <div className="animate-marquee items-center gap-2.5 px-3">
          {PLATFORMS.map((name) => (
            <PlatformPill key={`a-${name}`} name={name} />
          ))}
          {PLATFORMS.map((name) => (
            <PlatformPill key={`b-${name}`} name={name} />
          ))}
        </div>
      </div>
    </section>
  );
}
