import type { Lang } from "@/lib/i18n";
import { faqJsonLd } from "@/lib/faq";

export const BASE_URL = "https://media-saver-mate.lovable.app";

export type PageKey = "home" | "youtube" | "tiktok";
export type Platform = "youtube" | "tiktok";

interface PageDef {
  key: PageKey;
  platform?: Platform;
  paths: { en: string; ar: string };
}

export const PAGES: Record<PageKey, PageDef> = {
  home: {
    key: "home",
    paths: { en: "/", ar: "/ar" },
  },
  youtube: {
    key: "youtube",
    platform: "youtube",
    paths: { en: "/youtube-downloader", ar: "/ar/youtube-downloader" },
  },
  tiktok: {
    key: "tiktok",
    platform: "tiktok",
    paths: { en: "/tiktok-downloader", ar: "/ar/tiktok-downloader" },
  },
};

interface MetaText {
  title: string;
  desc: string;
  keywords: string;
}

const META: Record<PageKey, Record<Lang, MetaText>> = {
  home: {
    en: {
      title:
        "Free TikTok Downloader without Watermark & YouTube to MP4/MP3 | GrabVid",
      desc: "Download TikTok videos without watermark and YouTube videos as MP4 or MP3 — free, fast, no sign-up.",
      keywords:
        "TikTok downloader, no watermark, YouTube to MP4, YouTube to MP3, video downloader",
    },
    ar: {
      title: "تحميل تيك توك بدون علامة مائية ويوتيوب MP4 / MP3 مجانًا | جراب فيد",
      desc: "حمّل فيديوهات تيك توك بدون علامة مائية وفيديوهات يوتيوب بصيغة MP4 أو MP3 — مجانًا وبسرعة وبدون تسجيل.",
      keywords:
        "تحميل تيك توك, بدون علامة مائية, تحميل يوتيوب, تحويل يوتيوب MP4, تحويل يوتيوب MP3",
    },
  },
  youtube: {
    en: {
      title: "Free YouTube Video Downloader — MP4 1080p & MP3 | GrabVid",
      desc: "Download YouTube videos in MP4 1080p, 720p, 480p or extract MP3 audio at 320kbps. Free, fast and no sign-up.",
      keywords:
        "YouTube downloader, YouTube to MP4, YouTube to MP3, download YouTube video, 1080p",
    },
    ar: {
      title: "تحميل فيديوهات يوتيوب MP4 و MP3 مجانًا | جراب فيد",
      desc: "حمّل فيديوهات يوتيوب بصيغة MP4 بدقة 1080p أو 720p أو 480p أو استخرج صوت MP3 بجودة 320kbps. مجانًا وبدون تسجيل.",
      keywords:
        "تحميل يوتيوب, تحويل يوتيوب MP4, تحويل يوتيوب MP3, تنزيل فيديو يوتيوب, جودة 1080p",
    },
  },
  tiktok: {
    en: {
      title: "TikTok Downloader without Watermark — Save HD MP4 | GrabVid",
      desc: "Download TikTok videos without watermark in HD MP4, or grab the audio as MP3. Free, fast and works on mobile.",
      keywords:
        "TikTok downloader, no watermark, save TikTok video, TikTok to MP4, TikTok to MP3",
    },
    ar: {
      title: "تحميل فيديو تيك توك بدون علامة مائية بجودة HD | جراب فيد",
      desc: "حمّل فيديوهات تيك توك بدون علامة مائية بصيغة MP4 عالية الجودة، أو استخرج الصوت بصيغة MP3. مجانًا ويعمل على الجوال.",
      keywords:
        "تحميل تيك توك, بدون علامة مائية, تنزيل فيديو تيك توك, تيك توك MP4, تيك توك MP3",
    },
  },
};

/** Build the per-route head() payload: meta, canonical + hreflang links, JSON-LD. */
export function buildHead(key: PageKey, lang: Lang) {
  const def = PAGES[key];
  const m = META[key][lang];
  const canonical = BASE_URL + def.paths[lang];

  return {
    meta: [
      { title: m.title },
      { name: "description", content: m.desc },
      { name: "keywords", content: m.keywords },
      { property: "og:title", content: m.title },
      { property: "og:description", content: m.desc },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical },
      { property: "og:locale", content: lang === "ar" ? "ar_AR" : "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: m.title },
      { name: "twitter:description", content: m.desc },
    ],
    links: [
      { rel: "canonical", href: canonical },
      { rel: "alternate", hrefLang: "en", href: BASE_URL + def.paths.en },
      { rel: "alternate", hrefLang: "ar", href: BASE_URL + def.paths.ar },
      { rel: "alternate", hrefLang: "x-default", href: BASE_URL + def.paths.en },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(faqJsonLd(lang)),
      },
    ],
  };
}
