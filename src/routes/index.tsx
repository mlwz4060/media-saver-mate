import { createFileRoute } from "@tanstack/react-router";
import { Downloader } from "@/components/Downloader";
import { HowItWorks } from "@/components/HowItWorks";
import { Faq } from "@/components/Faq";
import { Header } from "@/components/Header";
import { Toaster } from "@/components/ui/sonner";
import { I18nProvider, useI18n } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme";
import { faqJsonLd } from "@/lib/faq";

const META_TITLE =
  "Free TikTok Downloader without Watermark & YouTube to MP4/MP3 | تحميل تيك توك بدون علامة مائية";
const META_DESC =
  "Download TikTok videos without watermark and YouTube videos as MP4 or MP3 — free, fast, no sign-up. تحميل فيديوهات تيك توك بدون علامة مائية ويوتيوب MP4 و MP3 مجانًا.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: META_TITLE },
      { name: "description", content: META_DESC },
      {
        name: "keywords",
        content:
          "TikTok downloader, no watermark, YouTube to MP4, YouTube to MP3, video downloader, تحميل تيك توك, بدون علامة مائية, تحميل يوتيوب",
      },
      { property: "og:title", content: META_TITLE },
      { property: "og:description", content: META_DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(faqJsonLd("en")),
      },
    ],
  }),
  component: Index,
});

function PageContent() {
  const { t } = useI18n();
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <div id="downloader">
          <Downloader />
        </div>
        <div id="how">
          <HowItWorks />
        </div>
        <Faq />
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-8 text-center text-xs text-muted-foreground">
          <p>{t("footer.disclaimer")}</p>
          <p className="mt-2">
            © {new Date().getFullYear()} {t("brand")}. {t("footer.rights")}
          </p>
        </div>
      </footer>

      <Toaster position="top-center" richColors />
    </div>
  );
}

function Index() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <PageContent />
      </I18nProvider>
    </ThemeProvider>
  );
}
