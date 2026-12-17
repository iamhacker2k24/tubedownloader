import Image from "next/image";
import type { VideoExtractResponse } from "@/types/video";

interface VideoSummaryCardProps {
  data: VideoExtractResponse;
}

export function VideoSummaryCard({ data }: VideoSummaryCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-emerald-200/90 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5 dark:border-emerald-900/70 dark:bg-[#0b1913]">
      {data.thumbnail ? (
        <Image
          src={data.thumbnail}
          alt={data.title || "Video thumbnail"}
          width={320}
          height={180}
          unoptimized
          referrerPolicy="no-referrer"
          className="h-32 w-full shrink-0 rounded-xl border border-emerald-200/70 object-cover sm:h-28 sm:w-48 dark:border-emerald-900/60"
        />
      ) : (
        <div className="flex h-32 w-full shrink-0 items-center justify-center rounded-xl border border-emerald-200/70 bg-emerald-50 text-emerald-600 sm:h-28 sm:w-48 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-400">
          <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </div>
      )}

      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-emerald-800 dark:bg-emerald-900/70 dark:text-emerald-300">
            {data.platform || "Media"}
          </span>
          {data.id && (
            <span className="font-mono text-xs text-emerald-700/70 dark:text-emerald-300/60">
              ID: {data.id}
            </span>
          )}
        </div>

        <h2 className="line-clamp-2 text-base font-semibold text-emerald-950 sm:text-lg dark:text-emerald-50">
          {data.title || "Extracted Media"}
        </h2>

        <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300/80">
          Found {data.counts.total} downloadable{" "}
          {data.counts.total === 1 ? "format" : "formats"} (
          {data.counts.videoAndMusic} video+audio, {data.counts.videoOnly}{" "}
          video-only, {data.counts.musicOnly} audio-only)
        </p>
      </div>
    </div>
  );
}
