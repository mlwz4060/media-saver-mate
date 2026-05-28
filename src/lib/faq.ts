import type { Lang } from "@/lib/i18n";

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ: Record<Lang, FaqItem[]> = {
  en: [
    {
      q: "How do I download a TikTok video without watermark?",
      a: "Open TikTok, tap Share on the video and choose Copy link. Paste that link into the input box at the top of this page and press Download. We detect TikTok automatically and offer a no-watermark MP4 option — just tap Download Now.",
    },
    {
      q: "How do I download a YouTube video as MP4 or MP3?",
      a: "Copy the YouTube video URL from your browser or the Share menu, paste it into the input field, and press Download. You can then choose MP4 in 1080p, 720p or 480p, or extract MP3 audio at 320kbps.",
    },
    {
      q: "Is GrabVid free to use?",
      a: "Yes. GrabVid is completely free with no sign-up, no software to install, and no limits on the number of videos you can download.",
    },
    {
      q: "Does it work on mobile phones?",
      a: "Absolutely. GrabVid is optimized for mobile and works directly in your phone's browser — perfect for downloading content shared from social media apps.",
    },
    {
      q: "Which platforms are supported?",
      a: "Right now GrabVid focuses on YouTube and TikTok. Paste any valid link from these platforms and we automatically detect it and show the best download options.",
    },
  ],
  ar: [
    {
      q: "كيف أحمّل فيديو تيك توك بدون علامة مائية؟",
      a: "افتح تيك توك واضغط مشاركة على الفيديو ثم اختر نسخ الرابط. الصق الرابط في الصندوق أعلى الصفحة واضغط تحميل. نكتشف تيك توك تلقائيًا ونوفر خيار MP4 بدون علامة مائية — فقط اضغط تحميل الآن.",
    },
    {
      q: "كيف أحمّل فيديو يوتيوب بصيغة MP4 أو MP3؟",
      a: "انسخ رابط فيديو يوتيوب من المتصفح أو من قائمة المشاركة، والصقه في حقل الإدخال ثم اضغط تحميل. يمكنك بعدها اختيار MP4 بدقة 1080p أو 720p أو 480p، أو استخراج صوت MP3 بجودة 320kbps.",
    },
    {
      q: "هل استخدام جراب فيد مجاني؟",
      a: "نعم. جراب فيد مجاني تمامًا بدون تسجيل وبدون تثبيت أي برنامج وبدون حد لعدد الفيديوهات التي يمكنك تحميلها.",
    },
    {
      q: "هل يعمل على الهواتف المحمولة؟",
      a: "بالتأكيد. جراب فيد محسّن للهواتف ويعمل مباشرة من متصفح هاتفك — مثالي لتحميل المحتوى المشارَك من تطبيقات التواصل الاجتماعي.",
    },
    {
      q: "ما المنصات المدعومة؟",
      a: "يركّز جراب فيد حاليًا على يوتيوب وتيك توك. الصق أي رابط صالح من هذه المنصات وسنكتشفه تلقائيًا ونعرض أفضل خيارات التحميل.",
    },
  ],
};

/** JSON-LD FAQPage schema (English used for crawlers; valid rich-snippet markup). */
export function faqJsonLd(lang: Lang = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ[lang].map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
