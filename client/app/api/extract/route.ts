import { NextResponse } from "next/server";
import { extractVideoLinks } from "@/lib/downloader";
import type { QualityFilter } from "@/types/video";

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
        { ok: false, error: "Please paste a video or audio link." },
        { status: 400 }
      );
    }

    const data = await extractVideoLinks(url, quality);

    if (!data.ok) {
      return NextResponse.json(data, { status: 422 });
    }

    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to extract download links.";
    const isInputError =
      /required|invalid url|unsupported url|invalid link/i.test(message);

    return NextResponse.json(
      { ok: false, error: message },
      { status: isInputError ? 400 : 500 }
    );
  }
}
