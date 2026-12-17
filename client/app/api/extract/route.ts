import { NextResponse } from "next/server";
import { extractVideoLinks } from "@/lib/downloader";
import type { QualityFilter } from "@/types/video";

const FRIENDLY_SERVER_ERROR =
  "Unable to fetch download links right now. Please try again later or contact the developer to fix this issue.";

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as {
      url?: unknown;
      quality?: unknown;
    } | null;

    const url = typeof body?.url === "string" ? body.url.trim() : "";
    const quality =
      typeof body?.quality === "string"
        ? (body.quality.trim() as QualityFilter)
        : "";

    if (!url) {
      return NextResponse.json(
        { ok: false, error: "Please paste a valid video or audio link." },
        { status: 400 }
      );
    }

    const data = await extractVideoLinks(url, quality);

    if (!data.ok) {
      console.error("[api/extract] Extraction failed:", {
        platform: data.platform,
        error: data.error,
      });
      return NextResponse.json(
        { ok: false, error: FRIENDLY_SERVER_ERROR },
        { status: 422 }
      );
    }

    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "";
    const isInputError =
      /required|invalid url|unsupported url|invalid link/i.test(message);

    if (isInputError) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please enter a valid, supported video or audio link.",
        },
        { status: 400 }
      );
    }

    console.error("[api/extract] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: FRIENDLY_SERVER_ERROR },
      { status: 500 }
    );
  }
}
