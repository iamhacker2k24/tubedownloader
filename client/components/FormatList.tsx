import type { VideoFormat } from "@/types/video";
import { FormatCard } from "./FormatCard";

interface FormatListProps {
  formats: VideoFormat[];
}

export function FormatList({ formats }: FormatListProps) {
  if (formats.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-emerald-300 bg-white/70 p-8 text-center text-sm text-emerald-800/80 dark:border-emerald-800/70 dark:bg-[#0b1913]/60 dark:text-emerald-300/75">
        No downloadable links found in this category. Try switching tabs or
        selecting &ldquo;All Formats&rdquo;.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {formats.map((format, index) => (
        <FormatCard
          key={`${format.itag}-${format.quality}-${index}`}
          format={format}
        />
      ))}
    </div>
  );
}
