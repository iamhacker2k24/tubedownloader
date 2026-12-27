"use client";

import { useMemo, useState, type FormEvent } from "react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FeaturesSection } from "@/components/FeaturesSection";
import { Footer } from "@/components/Footer";
import { FormatList } from "@/components/FormatList";
import { FormatTabs } from "@/components/FormatTabs";
import { Header } from "@/components/Header";
import { HowToSection } from "@/components/HowToSection";
import { SeoContentSection } from "@/components/SeoContentSection";
import { SupportedPlatforms } from "@/components/SupportedPlatforms";
import { UrlInputForm } from "@/components/UrlInputForm";
import { VideoSummaryCard } from "@/components/VideoSummaryCard";
import type {
  FormatCategory,
  VideoExtractResponse,
} from "@/types/video";

export default function HomePage() {
  const [url, setUrl] = useState("");
  const [activeTab, setActiveTab] = useState<FormatCategory>("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<VideoExtractResponse | null>(null);

  const visibleFormats = useMemo(() => {
    if (!result) return [];
    if (activeTab === "videoAndMusic") return result.videoAndMusic;
    if (activeTab === "videoOnly") return result.videoOnly;
    if (activeTab === "musicOnly") return result.musicOnly;
    return [
      ...result.videoAndMusic,
      ...result.videoOnly,
      ...result.musicOnly,
    ];
  }, [result, activeTab]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) return;

    setLoading(true);
    setError(null);
    setResult(null);
    setActiveTab("all");

    try {
      const response = await fetch("/api/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: trimmed }),
      });

      const data = (await response.json()) as VideoExtractResponse;
      if (!response.ok || !data.ok) {
        setError(
          data.error ||
            "Unable to fetch download links right now. Please try again later or contact the developer to fix this issue."
        );
        return;
      }

      setResult(data);
    } catch {
      setError(
        "Unable to connect right now. Please try again later or contact the developer to fix this issue."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-12 px-4 py-12 sm:px-6">
        <div className="space-y-7">
          <section className="space-y-3 text-center">
            <h1 className="text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-5xl dark:text-emerald-50">
              Download{" "}
              <span className="text-emerald-600 dark:text-emerald-400">
                Any Video
              </span>
            </h1>
            <p className="mx-auto max-w-lg text-sm text-emerald-800/80 sm:text-base dark:text-emerald-200/75">
              Paste any link to get all available video and audio download links
              in seconds.
            </p>
          </section>

          <UrlInputForm
            url={url}
            loading={loading}
            onUrlChange={setUrl}
            onSubmit={handleSubmit}
          />

          <SupportedPlatforms />

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 dark:border-red-900/70 dark:bg-red-950/40 dark:text-red-300"
            >
              {error}
            </div>
          )}

          {result && (
            <section className="space-y-4">
              <VideoSummaryCard data={result} />
              <FormatTabs
                activeTab={activeTab}
                counts={result.counts}
                onChange={setActiveTab}
              />
              <FormatList formats={visibleFormats} />
            </section>
          )}
        </div>

        <HowToSection />
        <FeaturesSection />
        <FaqAccordion />
        <SeoContentSection />
      </main>

      <Footer />
    </div>
  );
}
