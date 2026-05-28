import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "ar";

type Dict = Record<string, string>;

const en: Dict = {
  "brand": "GrabVid",
  "nav.how": "How it works",
  "nav.faq": "FAQ",
  "nav.download": "Download",
  "badge": "Free, fast & unlimited",
  "hero.h1": "Free TikTok Video Downloader without Watermark",
  "hero.h1.accent": "& YouTube to MP4 / MP3",
  "hero.sub":
    "Paste a YouTube or TikTok link. We detect the platform automatically and give you the right options — HD MP4, MP3 audio, or no-watermark TikTok video. No apps, no sign-up.",
  "yt.h1": "Free YouTube Video Downloader",
  "yt.h1.accent": "to MP4 & MP3",
  "yt.sub":
    "Paste any YouTube link to download videos in MP4 (1080p, 720p, 480p) or extract MP3 audio at 320kbps. Free, fast, no sign-up.",
  "tt.h1": "TikTok Downloader",
  "tt.h1.accent": "without Watermark",
  "tt.sub":
    "Paste a TikTok link to save videos in HD MP4 without the watermark, or grab the audio as MP3. Free, fast, works on mobile.",
  "input.placeholder": "Paste a YouTube or TikTok link here...",
  "btn.download": "Download",
  "btn.processing": "Processing",
  "feature.fast": "Lightning fast",
  "feature.safe": "100% safe",
  "feature.nowatermark": "No watermark",
  "loading": "Fetching available formats…",
  "error.invalid":
    "That doesn't look like a valid link. Please paste a full URL starting with https://",
  "error.unsupported":
    "Unsupported link. Right now we support YouTube and TikTok URLs only.",
  "result.ready": "Your video is ready to download",
  "result.formats": "formats available",
  "format.download": "Download Now",
  "format.preparing": "Preparing",
  "format.ready": "Ready",
  "format.nowatermark": "No Watermark",
  "format.watermark": "With Watermark",
  "format.audio": "Audio only",
  "toast.detected.youtube": "YouTube video detected",
  "toast.detected.tiktok": "TikTok video detected",
  "toast.ready": "Download links are ready!",
  "toast.started": "Your download is starting…",
  "platform.youtube": "YouTube",
  "platform.tiktok": "TikTok",
  "how.h2": "How to download videos from TikTok & YouTube",
  "how.sub": "Three simple steps. No software to install, works on any device.",
  "how.s1.title": "Copy the link",
  "how.s1.text":
    "Open the video on TikTok or YouTube and tap Share, then Copy link.",
  "how.s2.title": "Paste & detect",
  "how.s2.text":
    "Paste the link into the box above. We auto-detect the platform instantly.",
  "how.s3.title": "Pick & save",
  "how.s3.text":
    "Choose MP4, MP3, or a no-watermark TikTok file and save it to your device.",
  "faq.h2": "Frequently Asked Questions",
  "faq.sub": "Everything you need to know about downloading videos.",
  "footer.disclaimer":
    "GrabVid is a demo interface. Please only download content you own or have rights to, and respect each platform's terms of service.",
  "footer.rights": "All rights reserved.",
  "lang.toggle": "العربية",
  "theme.toggle": "Toggle theme",
};

const ar: Dict = {
  "brand": "جراب فيد",
  "nav.how": "طريقة الاستخدام",
  "nav.faq": "الأسئلة الشائعة",
  "nav.download": "تحميل",
  "badge": "مجاني وسريع وغير محدود",
  "hero.h1": "تحميل فيديوهات تيك توك بدون علامة مائية",
  "hero.h1.accent": "وتحويل يوتيوب إلى MP4 / MP3",
  "hero.sub":
    "الصق رابط يوتيوب أو تيك توك. نكتشف المنصة تلقائيًا ونمنحك الخيارات المناسبة — فيديو MP4 بجودة عالية، صوت MP3، أو فيديو تيك توك بدون علامة مائية. بدون تطبيقات وبدون تسجيل.",
  "yt.h1": "تحميل فيديوهات يوتيوب مجانًا",
  "yt.h1.accent": "بصيغة MP4 و MP3",
  "yt.sub":
    "الصق أي رابط يوتيوب لتحميل الفيديو بصيغة MP4 (1080p أو 720p أو 480p) أو استخراج صوت MP3 بجودة 320kbps. مجانًا وبسرعة وبدون تسجيل.",
  "tt.h1": "تحميل تيك توك",
  "tt.h1.accent": "بدون علامة مائية",
  "tt.sub":
    "الصق رابط تيك توك لحفظ الفيديو بصيغة MP4 عالية الجودة بدون علامة مائية، أو استخرج الصوت بصيغة MP3. مجانًا ويعمل على الجوال.",
  "input.placeholder": "الصق رابط يوتيوب أو تيك توك هنا...",
  "btn.download": "تحميل",
  "btn.processing": "جارٍ المعالجة",
  "feature.fast": "سريع للغاية",
  "feature.safe": "آمن 100%",
  "feature.nowatermark": "بدون علامة مائية",
  "loading": "جارٍ جلب الصيغ المتاحة…",
  "error.invalid":
    "هذا لا يبدو رابطًا صالحًا. الرجاء لصق رابط كامل يبدأ بـ https://",
  "error.unsupported":
    "رابط غير مدعوم. ندعم حاليًا روابط يوتيوب وتيك توك فقط.",
  "result.ready": "الفيديو جاهز للتحميل",
  "result.formats": "صيغة متاحة",
  "format.download": "تحميل الآن",
  "format.preparing": "جارٍ التحضير",
  "format.ready": "جاهز",
  "format.nowatermark": "بدون علامة مائية",
  "format.watermark": "مع علامة مائية",
  "format.audio": "صوت فقط",
  "toast.detected.youtube": "تم اكتشاف فيديو يوتيوب",
  "toast.detected.tiktok": "تم اكتشاف فيديو تيك توك",
  "toast.ready": "روابط التحميل جاهزة!",
  "toast.started": "بدأ التحميل…",
  "platform.youtube": "يوتيوب",
  "platform.tiktok": "تيك توك",
  "how.h2": "كيفية تحميل الفيديوهات من تيك توك ويوتيوب",
  "how.sub": "ثلاث خطوات بسيطة. بدون تثبيت برامج، يعمل على أي جهاز.",
  "how.s1.title": "انسخ الرابط",
  "how.s1.text":
    "افتح الفيديو على تيك توك أو يوتيوب واضغط مشاركة ثم نسخ الرابط.",
  "how.s2.title": "الصق واكتشف",
  "how.s2.text": "الصق الرابط في الصندوق أعلاه. نكتشف المنصة فورًا تلقائيًا.",
  "how.s3.title": "اختر واحفظ",
  "how.s3.text":
    "اختر MP4 أو MP3 أو ملف تيك توك بدون علامة مائية واحفظه على جهازك.",
  "faq.h2": "الأسئلة الشائعة",
  "faq.sub": "كل ما تحتاج معرفته حول تحميل الفيديوهات.",
  "footer.disclaimer":
    "جراب فيد واجهة تجريبية. يرجى تحميل المحتوى الذي تملكه أو لديك الحق فيه فقط، واحترام شروط استخدام كل منصة.",
  "footer.rights": "جميع الحقوق محفوظة.",
  "lang.toggle": "English",
  "theme.toggle": "تبديل المظهر",
};

const DICTS: Record<Lang, Dict> = { en, ar };

interface I18nContextValue {
  lang: Lang;
  dir: "ltr" | "rtl";
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const STORAGE_KEY = "grabvid-lang";

export function I18nProvider({
  children,
  lang: controlledLang,
  onToggle,
}: {
  children: ReactNode;
  /** When provided, language is controlled by the route (no localStorage). */
  lang?: Lang;
  /** Called by the language toggle when running in route-controlled mode. */
  onToggle?: () => void;
}) {
  const [internalLang, setInternalLang] = useState<Lang>("en");
  const lang = controlledLang ?? internalLang;

  // Only hydrate from localStorage when uncontrolled.
  useEffect(() => {
    if (controlledLang) return;
    const stored = (typeof window !== "undefined" &&
      window.localStorage.getItem(STORAGE_KEY)) as Lang | null;
    if (stored === "en" || stored === "ar") {
      setInternalLang(stored);
    }
  }, [controlledLang]);

  // Keep the document <html lang/dir> in sync with the active language.
  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    if (controlledLang) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang, controlledLang]);

  const setLang = (l: Lang) => {
    if (controlledLang) return;
    setInternalLang(l);
  };
  const toggleLang = () => {
    if (onToggle) {
      onToggle();
      return;
    }
    setInternalLang((p) => (p === "en" ? "ar" : "en"));
  };
  const t = (key: string) => DICTS[lang][key] ?? DICTS.en[key] ?? key;

  const dir: "ltr" | "rtl" = lang === "ar" ? "rtl" : "ltr";

  return (
    <I18nContext.Provider value={{ lang, dir, setLang, toggleLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
