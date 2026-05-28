import { Downloader } from "@/components/Downloader";
import { HowItWorks } from "@/components/HowItWorks";
import { Faq } from "@/components/Faq";
import { Header } from "@/components/Header";
import { Toaster } from "@/components/ui/sonner";
import { I18nProvider, useI18n, type Lang } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme";
import { PAGES, type PageKey, type Platform } from "@/lib/routes";

function PageContent({
  platform,
  homePath,
}: {
  platform?: Platform;
  homePath: string;
}) {
  const { t } = useI18n();
  return (
    <div className="min-h-screen bg-background">
      <Header homePath={homePath} />
      <main>
        <div id="downloader">
          <Downloader platform={platform} />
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

export function DownloaderPage({
  pageKey,
  lang,
  platform,
}: {
  pageKey: PageKey;
  lang: Lang;
  platform?: Platform;
}) {
  const altLang: Lang = lang === "en" ? "ar" : "en";
  const altPath = PAGES[pageKey].paths[altLang];

  const handleToggle = () => {
    if (typeof window !== "undefined") {
      window.location.assign(altPath);
    }
  };

  return (
    <ThemeProvider>
      <I18nProvider lang={lang} onToggle={handleToggle}>
        <PageContent platform={platform} homePath={PAGES.home.paths[lang]} />
      </I18nProvider>
    </ThemeProvider>
  );
}
