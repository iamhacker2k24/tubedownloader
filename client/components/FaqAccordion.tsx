"use client";

import { useState } from "react";

const ITEMS = [
  {
    q: "Which platforms can I download from?",
    a: "You can extract download links from YouTube, Instagram, Facebook, X / Twitter, Threads, LinkedIn, TeraBox, Spotify, TikTok, Reddit, Vimeo, Pinterest, and 25+ other platforms.",
  },
  {
    q: "Is this tool for educational use and what are the risks?",
    a: "A2ZDownloader is provided strictly for educational, research, and personal reference purposes. You use this tool at your own risk and are solely responsible for respecting copyright laws and each platform's terms of service.",
  },
  {
    q: "Can I download audio-only files?",
    a: "Yes. After fetching links, switch to the Audio Only tab to view and download standalone audio streams.",
  },
  {
    q: "Why are some videos split into Video Only and Audio Only?",
    a: "High-resolution streams (such as 1080p or 4K) on platforms like YouTube are often served as separate adaptive video and audio tracks. Standard combined formats appear under Video + Audio.",
  },
  {
    q: "Does it work on private accounts or DRM-protected videos?",
    a: "No. Only publicly accessible media links are supported. Private profiles, login-gated content, and DRM-protected streams cannot be extracted.",
  },
  {
    q: "Where are downloaded files saved?",
    a: "Files are saved directly to your browser or device default Downloads folder (on phones, check your Files or Downloads app; on desktop, press Ctrl + J or Cmd + J).",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 space-y-6">
      <div className="space-y-2 text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          Got Questions?
        </span>
        <h2 className="text-2xl font-extrabold tracking-tight text-emerald-950 sm:text-3xl dark:text-emerald-50">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="space-y-3">
        {ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className="overflow-hidden rounded-2xl border border-emerald-200/80 bg-white dark:border-emerald-900/70 dark:bg-[#0b1913]"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex min-h-[52px] w-full touch-manipulation items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-emerald-950 transition hover:bg-emerald-50/60 dark:text-emerald-50 dark:hover:bg-emerald-950/50"
              >
                <span>{item.q}</span>
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 transition-transform dark:bg-emerald-900/70 dark:text-emerald-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              {isOpen && (
                <div className="border-t border-emerald-100 px-5 py-3.5 text-xs leading-relaxed text-emerald-800/80 sm:text-sm dark:border-emerald-900/50 dark:text-emerald-200/75">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
