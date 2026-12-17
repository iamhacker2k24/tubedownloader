"use client";

import type { FormatCategory, VideoCounts } from "@/types/video";

interface FormatTabsProps {
  activeTab: FormatCategory;
  counts: VideoCounts;
  onChange: (tab: FormatCategory) => void;
}

export function FormatTabs({ activeTab, counts, onChange }: FormatTabsProps) {
  const tabs: { id: FormatCategory; label: string; count: number }[] = [
    { id: "all", label: "All Links", count: counts.total },
    { id: "videoAndMusic", label: "Video + Audio", count: counts.videoAndMusic },
    { id: "videoOnly", label: "Video Only", count: counts.videoOnly },
    { id: "musicOnly", label: "Audio Only", count: counts.musicOnly },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
              isActive
                ? "border-emerald-600 bg-emerald-600 text-white shadow-sm dark:border-emerald-500 dark:bg-emerald-500 dark:text-emerald-950"
                : "border-emerald-200 bg-white text-emerald-900 hover:bg-emerald-50 dark:border-emerald-900/70 dark:bg-[#0b1913] dark:text-emerald-100 dark:hover:bg-emerald-950/70"
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`rounded-md px-1.5 py-0.5 text-[11px] font-bold ${
                isActive
                  ? "bg-white/20 text-white dark:bg-emerald-950/20 dark:text-emerald-950"
                  : "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/70 dark:text-emerald-300"
              }`}
            >
              {tab.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
