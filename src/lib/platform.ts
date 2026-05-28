export type Platform = "youtube" | "tiktok";

export interface VideoFormat {
  id: string;
  /** translation key for the badge label, e.g. "format.nowatermark" */
  badgeKey?: string;
  label: string;
  quality: string;
  type: "video" | "audio";
  size: string;
}

export interface VideoResult {
  platform: Platform;
  title: string;
  thumbnail: string;
  duration: string;
  source: string;
  formats: VideoFormat[];
}

const YOUTUBE_RE =
  /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be|m\.youtube\.com|music\.youtube\.com)\//i;
const TIKTOK_RE =
  /^(https?:\/\/)?(www\.|vm\.|vt\.|m\.)?(tiktok\.com)\//i;

export function isValidUrl(url: string): boolean {
  return /^https?:\/\/.+\..+/.test(url.trim());
}

export function detectPlatform(url: string): Platform | null {
  const u = url.trim();
  if (YOUTUBE_RE.test(u)) return "youtube";
  if (TIKTOK_RE.test(u)) return "tiktok";
  return null;
}

const YOUTUBE_THUMB =
  "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=640&q=70";
const TIKTOK_THUMB =
  "https://images.unsplash.com/photo-1611605698335-8b1569810432?auto=format&fit=crop&w=640&q=70";

export function buildResult(platform: Platform, url: string): VideoResult {
  if (platform === "youtube") {
    return {
      platform,
      title: "YouTube video",
      thumbnail: YOUTUBE_THUMB,
      duration: "4:11",
      source: url,
      formats: [
        { id: "yt-1080", label: "MP4", quality: "1080p", type: "video", size: "62.4 MB" },
        { id: "yt-720", label: "MP4", quality: "720p", type: "video", size: "34.8 MB" },
        { id: "yt-480", label: "MP4", quality: "480p", type: "video", size: "19.2 MB" },
        { id: "yt-mp3", label: "MP3", quality: "320kbps", type: "audio", size: "9.6 MB", badgeKey: "format.audio" },
      ],
    };
  }

  // TikTok
  return {
    platform,
    title: "TikTok video",
    thumbnail: TIKTOK_THUMB,
    duration: "0:28",
    source: url,
    formats: [
      { id: "tt-nowm", label: "MP4", quality: "HD", type: "video", size: "7.1 MB", badgeKey: "format.nowatermark" },
      { id: "tt-wm", label: "MP4", quality: "HD", type: "video", size: "7.3 MB", badgeKey: "format.watermark" },
      { id: "tt-mp3", label: "MP3", quality: "128kbps", type: "audio", size: "1.4 MB", badgeKey: "format.audio" },
    ],
  };
}
