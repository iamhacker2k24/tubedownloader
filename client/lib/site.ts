const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://a2zdownloader.vercel.app";

export function getSiteUrl(): string {
  return BASE_URL;
}
