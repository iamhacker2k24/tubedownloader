interface PlatformIconProps {
  name: string;
}

const BRAND_COLORS: Record<string, string> = {
  YouTube: "bg-red-600 text-white",
  Instagram: "bg-pink-600 text-white",
  Facebook: "bg-blue-600 text-white",
  "X / Twitter": "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900",
  Threads: "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900",
  LinkedIn: "bg-sky-700 text-white",
  TeraBox: "bg-sky-500 text-white",
  Spotify: "bg-emerald-500 text-white",
  TikTok: "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900",
  Reddit: "bg-orange-600 text-white",
  Vimeo: "bg-sky-500 text-white",
  Pinterest: "bg-red-600 text-white",
  Snapchat: "bg-yellow-400 text-zinc-900",
  Telegram: "bg-sky-500 text-white",
  SoundCloud: "bg-orange-500 text-white",
  "Apple Music": "bg-rose-500 text-white",
  "Amazon Music": "bg-cyan-600 text-white",
  Twitch: "bg-purple-600 text-white",
  Dailymotion: "bg-blue-700 text-white",
  "Google Drive": "bg-emerald-600 text-white",
  Netflix: "bg-red-700 text-white",
  Hotstar: "bg-indigo-700 text-white",
  JioCinema: "bg-pink-600 text-white",
  JioSaavn: "bg-teal-600 text-white",
  SonyLIV: "bg-amber-600 text-white",
  ZEE5: "bg-purple-700 text-white",
  "MX Player": "bg-blue-600 text-white",
  ShareChat: "bg-amber-500 text-zinc-900",
  Moj: "bg-orange-500 text-white",
  Josh: "bg-sky-600 text-white",
  Chingari: "bg-rose-600 text-white",
  Quora: "bg-red-700 text-white",
  Tumblr: "bg-indigo-800 text-white",
  Blogger: "bg-orange-600 text-white",
  "Archive.org": "bg-zinc-700 text-white",
};

export function PlatformIcon({ name }: PlatformIconProps) {
  switch (name) {
    case "YouTube":
      return (
        <svg className="h-4 w-4 text-red-600 dark:text-red-500" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 00.5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 002.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 002.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg className="h-4 w-4 text-pink-600 dark:text-pink-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Facebook":
      return (
        <svg className="h-4 w-4 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.5v3h2.8v8h3.2z" />
        </svg>
      );
    case "X / Twitter":
      return (
        <svg className="h-3.5 w-3.5 text-zinc-900 dark:text-zinc-100" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.3 22H3.2l7.3-8.3L1 2h6.4l4.4 5.8L18.9 2zm-1.1 18h1.7L6.4 3.9H4.6L17.8 20z" />
        </svg>
      );
    case "Spotify":
      return (
        <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm4.6 14.4a.6.6 0 01-.9.2c-2.4-1.5-5.5-1.8-9.1-1a.6.6 0 11-.3-1.2c4-.9 7.4-.5 10.1 1.1.3.2.4.6.2.9zm1.2-2.7a.8.8 0 01-1.1.3c-2.8-1.7-7-2.2-10.3-1.2a.8.8 0 11-.5-1.5c3.8-1.1 8.5-.6 11.7 1.3.3.2.4.7.2 1.1zm.1-2.8c-3.3-2-8.8-2.2-12-1.2a.9.9 0 11-.6-1.8c3.7-1.1 9.8-.9 13.6 1.4a.9.9 0 01-1 1.6z" />
        </svg>
      );
    case "TikTok":
      return (
        <svg className="h-4 w-4 text-zinc-900 dark:text-zinc-100" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.6 6.7a4.8 4.8 0 01-3.8-4.2V2h-3.4v13.7a2.9 2.9 0 11-2-2.7V9.5a6.3 6.3 0 105.4 6.2V8.9a8.2 8.2 0 004.8 1.5V7c-.3 0-.7-.1-1-.3z" />
        </svg>
      );
    case "Reddit":
      return (
        <svg className="h-4 w-4 text-orange-600 dark:text-orange-400" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm5.8 11.3a1.5 1.5 0 01-.6 1.2c0 2.2-2.3 4-5.2 4s-5.2-1.8-5.2-4a1.5 1.5 0 01-.6-1.2 1.5 1.5 0 012.5-1.1 6.3 6.3 0 013.1-.9l.6-2.8 2 .4a1.1 1.1 0 11-.2.9l-1.3-.3-.4 2a6.3 6.3 0 013 .9 1.5 1.5 0 012.3 1zm-7.5.7a1 1 0 100 2 1 1 0 000-2zm3.4 0a1 1 0 100 2 1 1 0 000-2zm-3.6 3.1c.6.5 1.3.7 1.9.7s1.3-.2 1.9-.7a.4.4 0 00-.6-.6c-.4.3-.9.5-1.3.5s-.9-.2-1.3-.5a.4.4 0 00-.6.6z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg className="h-4 w-4 text-sky-700 dark:text-sky-400" viewBox="0 0 24 24" fill="currentColor">
          <path d="M4.98 3.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM3 9h4v12H3V9zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4V9z" />
        </svg>
      );
    case "Pinterest":
      return (
        <svg className="h-4 w-4 text-red-600 dark:text-red-500" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2a10 10 0 00-3.6 19.3c-.1-.8-.1-2 .1-2.9l1.1-4.6s-.3-.6-.3-1.4c0-1.3.8-2.3 1.7-2.3.8 0 1.2.6 1.2 1.3 0 .8-.5 2-.8 3.1-.2.9.5 1.7 1.4 1.7 1.7 0 2.9-1.8 2.9-4.3 0-2.2-1.6-3.8-3.9-3.8-2.7 0-4.2 2-4.2 4.1 0 .8.3 1.7.7 2.1a.3.3 0 01.1.3l-.3 1.1c0 .2-.2.2-.4.1-1.3-.6-2-2.4-2-3.9 0-3.2 2.3-6.1 6.7-6.1 3.5 0 6.2 2.5 6.2 5.8 0 3.5-2.2 6.3-5.2 6.3-1 0-2-.5-2.3-1.1l-.6 2.4c-.2.9-.8 2-1.3 2.7A10 10 0 1012 2z" />
        </svg>
      );
    case "Telegram":
      return (
        <svg className="h-4 w-4 text-sky-500 dark:text-sky-400" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm4.6 6.8l-1.5 7.2c-.1.5-.4.6-.9.4l-2.4-1.8-1.2 1.1c-.1.1-.3.3-.5.3l.2-2.5 4.5-4.1c.2-.2 0-.3-.3-.1l-5.6 3.5-2.4-.7c-.5-.2-.5-.5.1-.8l9.4-3.6c.4-.2.8.1.6.9z" />
        </svg>
      );
    default: {
      const badgeClass = BRAND_COLORS[name] || "bg-emerald-600 text-white";
      const initials = name
        .split(/[\s.]+/)
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
      return (
        <span
          className={`inline-flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-extrabold ${badgeClass}`}
        >
          {initials}
        </span>
      );
    }
  }
}
