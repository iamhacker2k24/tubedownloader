import { createRequire } from "node:module";
import path from "node:path";
import type { QualityFilter, VideoExtractResponse } from "@/types/video";

type GetVideoDataFn = (
  link: string,
  options?: { quality?: string; cookie?: string; allClients?: boolean }
) => Promise<VideoExtractResponse>;

const ALLOWED_QUALITIES = new Set<QualityFilter>([
  "",
  "best",
  "1080",
  "720",
  "360",
  "audio",
]);

function getBackendMain(): GetVideoDataFn {
  const backendRequire = createRequire(
    path.join(process.cwd(), "..", "back", "package.json")
  );
  const entry = ["./", "index.js"].join("");
  const backendModule = backendRequire(entry) as
    | GetVideoDataFn
    | { default: GetVideoDataFn };

  return typeof backendModule === "function"
    ? backendModule
    : backendModule.default;
}

/**
 * Calls the exported main(url, options) function from ../back/index.js
 * so backend logic can be customized without changing the frontend.
 */
export async function extractVideoLinks(
  rawUrl: string,
  quality: QualityFilter = ""
): Promise<VideoExtractResponse> {
  const link = rawUrl.trim();
  if (!link) {
    throw new Error("Please paste a valid video or audio link.");
  }

  const safeQuality = ALLOWED_QUALITIES.has(quality) ? quality : "";
  const options = safeQuality ? { quality: safeQuality } : {};

  const callBackendMain = getBackendMain();
  return callBackendMain(link, options);
}
