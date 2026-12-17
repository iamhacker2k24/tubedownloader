export type FormatCategory = "all" | "videoAndMusic" | "videoOnly" | "musicOnly";

export type QualityFilter = "" | "best" | "1080" | "720" | "360" | "audio";

export interface VideoFormat {
  itag: string | number;
  quality: string;
  type: string;
  codec: string;
  hasVideo: boolean;
  hasAudio: boolean;
  length: string | number;
  size: string;
  url: string;
  fps?: number;
  bitrate?: number;
  client?: string;
}

export interface VideoCounts {
  videoAndMusic: number;
  videoOnly: number;
  musicOnly: number;
  total: number;
}

export interface VideoExtractResponse {
  ok: boolean;
  platform: string;
  id: string;
  title: string;
  thumbnail: string | null;
  counts: VideoCounts;
  videoAndMusic: VideoFormat[];
  videoOnly: VideoFormat[];
  musicOnly: VideoFormat[];
  error: string | null;
}
