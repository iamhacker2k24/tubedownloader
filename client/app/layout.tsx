import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Geist_Mono } from "next/font/google";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ThemeProvider } from "@/components/ThemeProvider";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "A2ZDownloader — Download Any Video & Audio Online Free",
    template: "%s | A2ZDownloader",
  },
  description:
    "Download videos and audio in HD, 1080p, 4K, or MP3 from YouTube, Instagram, Facebook, X/Twitter, TikTok, Threads, LinkedIn, TeraBox, Spotify, and 35+ platforms.",
  keywords: [
    "video downloader",
    "download any video",
    "online video downloader",
    "youtube downloader",
    "instagram reels downloader",
    "facebook video downloader",
    "twitter video downloader",
    "tiktok video downloader",
    "terabox downloader",
    "threads video downloader",
    "audio downloader",
    "all video downloader",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "A2ZDownloader",
    title: "A2ZDownloader — Download Any Video & Audio Online Free",
    description:
      "Paste any link to get direct video + audio, video-only, and audio-only download links across 35+ platforms.",
    images: [
      {
        url: "/downloader-preview.jpg",
        width: 1200,
        height: 630,
        alt: "A2ZDownloader multi-platform video and audio downloader",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "A2ZDownloader — Download Any Video & Audio Online Free",
    description:
      "Paste any link to download video and audio in HD/4K from YouTube, Instagram, Facebook, X, TikTok, TeraBox, and 35+ platforms.",
    images: ["/downloader-preview.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "ygKQftjbPqNJXI6WYUHM0KhY1EPXZsHEBjpusZ-Ppg4",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <SeoJsonLd />
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
