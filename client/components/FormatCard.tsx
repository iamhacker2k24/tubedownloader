"use client";

import { useState } from "react";
import type { VideoFormat } from "@/types/video";

interface FormatCardProps {
  format: VideoFormat;
}

function getStreamBadge(format: VideoFormat) {
  if (format.hasVideo && format.hasAudio) {
    return {
      label: "Video + Audio",
      classes:
        "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/70 dark:text-emerald-300",
    };
  }
  if (format.hasVideo) {
    return {
      label: "Video Only",
      classes:
        "bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300",
    };
  }
  return {
    label: "Audio Only",
    classes:
      "bg-lime-100 text-lime-800 dark:bg-lime-900/60 dark:text-lime-300",
  };
}

function formatDuration(length: string | number) {
  if (length === "-" || length === "" || length === null || length === undefined) {
    return null;
  }
  const str = String(length);
  return str.endsWith("s") ? str : `${str}s`;
}

function fallbackCopy(text: string) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

export function FormatCard({ format }: FormatCardProps) {
  const [copied, setCopied] = useState(false);
  const badge = getStreamBadge(format);
  const duration = formatDuration(format.length);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(format.url);
      } else {
        fallbackCopy(format.url);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      try {
        fallbackCopy(format.url);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      } catch {
        // Ignore clipboard failure
      }
    }
  };

  return (
    <div className="flex flex-col justify-between gap-3 rounded-xl border border-emerald-200/80 bg-white p-4 transition hover:border-emerald-400 sm:flex-row sm:items-center dark:border-emerald-900/70 dark:bg-[#0b1913] dark:hover:border-emerald-600">
      <div className="min-w-0 space-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold uppercase ${badge.classes}`}>
            {badge.label}
          </span>
          <span className="text-sm font-bold text-emerald-950 dark:text-emerald-50">
            {format.quality !== "-" ? format.quality : "Standard"}
          </span>
          {format.fps ? (
            <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              {format.fps} fps
            </span>
          ) : null}
          {format.size && format.size !== "-" ? (
            <span className="text-xs font-medium text-emerald-700/80 dark:text-emerald-300/80">
              • {format.size}
            </span>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-emerald-800/70 dark:text-emerald-300/70">
          <span>Type: {format.type || "-"}</span>
          {format.codec && format.codec !== "-" ? (
            <span className="font-mono">Codec: {format.codec}</span>
          ) : null}
          {duration ? <span>Duration: {duration}</span> : null}
          {format.bitrate ? (
            <span>{Math.round(format.bitrate / 1000)} kbps</span>
          ) : null}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="min-h-[40px] flex-1 touch-manipulation rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs font-semibold text-emerald-900 transition hover:bg-emerald-100 active:scale-95 sm:flex-initial dark:border-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-200 dark:hover:bg-emerald-900"
        >
          {copied ? "Copied!" : "Copy Link"}
        </button>

        <a
          href={format.url}
          target="_blank"
          rel="noopener noreferrer"
          download
          className="inline-flex min-h-[40px] flex-1 touch-manipulation items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 active:scale-[0.98] sm:flex-initial dark:bg-emerald-500 dark:text-emerald-950 dark:hover:bg-emerald-400"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3" />
          </svg>
          <span>Download</span>
        </a>
      </div>
    </div>
  );
}
