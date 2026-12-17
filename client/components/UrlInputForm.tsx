"use client";

import { useState, type FormEvent } from "react";

interface UrlInputFormProps {
  url: string;
  loading: boolean;
  onUrlChange: (value: string) => void;
  onSubmit: (e: FormEvent) => void;
}

export function UrlInputForm({
  url,
  loading,
  onUrlChange,
  onSubmit,
}: UrlInputFormProps) {
  const [pasteHint, setPasteHint] = useState<string | null>(null);

  const handlePaste = async () => {
    setPasteHint(null);
    try {
      if (!navigator.clipboard?.readText) {
        setPasteHint("Tap and hold the input box to paste your link.");
        return;
      }
      const text = await navigator.clipboard.readText();
      if (text) {
        onUrlChange(text.trim());
      } else {
        setPasteHint("Clipboard is empty. Copy a link first.");
      }
    } catch {
      setPasteHint("Clipboard blocked by browser. Tap and hold input to paste.");
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-emerald-200/90 bg-white p-3.5 shadow-lg shadow-emerald-950/5 sm:p-4 dark:border-emerald-900/70 dark:bg-[#0b1913] dark:shadow-black/30"
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <input
            type="text"
            inputMode="url"
            autoComplete="off"
            value={url}
            onChange={(e) => {
              setPasteHint(null);
              onUrlChange(e.target.value);
            }}
            placeholder="Paste video or audio link (YouTube, Instagram, X, Facebook, TeraBox...)"
            aria-label="Video or audio URL"
            disabled={loading}
            className="min-h-[48px] w-full rounded-xl border border-emerald-200 bg-emerald-50/40 py-3.5 pl-4 pr-20 text-sm text-emerald-950 placeholder-emerald-700/50 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 disabled:opacity-60 dark:border-emerald-800/80 dark:bg-[#06100b] dark:text-emerald-50 dark:placeholder-emerald-400/40 dark:focus:border-emerald-400"
          />

          <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1">
            {url ? (
              <button
                type="button"
                onClick={() => {
                  setPasteHint(null);
                  onUrlChange("");
                }}
                disabled={loading}
                className="min-h-[34px] touch-manipulation rounded-lg px-2.5 py-1.5 text-xs font-medium text-emerald-700 hover:bg-emerald-100 active:scale-95 dark:text-emerald-300 dark:hover:bg-emerald-900/60"
              >
                Clear
              </button>
            ) : (
              <button
                type="button"
                onClick={handlePaste}
                disabled={loading}
                className="min-h-[34px] touch-manipulation rounded-lg bg-emerald-100 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-200 active:scale-95 dark:bg-emerald-900/70 dark:text-emerald-200 dark:hover:bg-emerald-800"
              >
                Paste
              </button>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || !url.trim()}
          className="inline-flex min-h-[48px] touch-manipulation items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/25 transition hover:bg-emerald-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-emerald-500 dark:text-emerald-950 dark:hover:bg-emerald-400"
        >
          {loading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
              <span>Fetching...</span>
            </>
          ) : (
            <span>Get Links</span>
          )}
        </button>
      </div>

      {pasteHint && (
        <p className="mt-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
          {pasteHint}
        </p>
      )}
    </form>
  );
}
