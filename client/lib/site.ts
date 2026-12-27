const RAW_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://a2zdownloader.vercel.app");

const BASE_URL = RAW_URL.replace(/\/$/, "");

export function getSiteUrl(): string {
  return BASE_URL;
}
