import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "FAQ & Help",
  description:
    "Frequently asked questions about A2ZDownloader, supported platforms, video/audio formats, and educational usage.",
  alternates: { canonical: "/faq" },
};

const FAQS = [
  {
    q: "How do I download a video or audio file?",
    a: "Paste any supported video or audio URL into the input box, click Get Links, and choose your preferred format from the results.",
  },
  {
    q: "Is this tool for educational use and what are the risks?",
    a: "A2ZDownloader is intended strictly for educational, research, and personal reference purposes. You use the service at your own risk and are solely responsible for complying with copyright laws and platform terms.",
  },
  {
    q: "What is the difference between Video + Audio, Video Only, and Audio Only?",
    a: "Video + Audio includes both picture and sound in one file. Video Only provides high-resolution video streams without an audio track. Audio Only provides standalone audio streams.",
  },
  {
    q: "Does it work on private accounts or DRM-protected videos?",
    a: "No. Only publicly accessible media URLs are supported. Private profiles, login-gated videos, and DRM-protected streams cannot be extracted.",
  },
  {
    q: "Which platforms are supported?",
    a: "YouTube, Instagram, Facebook, X / Twitter, Threads, LinkedIn, TeraBox, Spotify, TikTok, Reddit, Vimeo, Pinterest, and 25+ other platforms.",
  },
  {
    q: "Do you store downloaded videos?",
    a: "No. All download links are resolved on demand and point directly to the source platform.",
  },
];

export default function FaqPage() {
  return (
    <LegalPageShell title="Frequently Asked Questions" updatedAt="December 2026">
      <div className="space-y-5">
        {FAQS.map((item) => (
          <section key={item.q} className="space-y-1.5">
            <h2 className="text-base font-bold text-emerald-950 dark:text-emerald-50">
              {item.q}
            </h2>
            <p>{item.a}</p>
          </section>
        ))}
      </div>
    </LegalPageShell>
  );
}
