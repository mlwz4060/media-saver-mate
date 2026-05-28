import { Download, Languages, Moon, Sun } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { PAGES } from "@/lib/routes";

export function Header({ homePath = "/" }: { homePath?: string }) {
  const { t, lang, toggleLang } = useI18n();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <a href={homePath} className="flex items-center gap-2 font-extrabold text-foreground">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg text-primary-foreground"
            style={{ background: "var(--gradient-primary)" }}
          >
            <Download className="h-4 w-4" />
          </span>
          <span className="text-lg tracking-tight">{t("brand")}</span>
        </a>

        <div className="flex items-center gap-2">
          <nav className="hidden gap-5 px-2 text-sm font-medium text-muted-foreground sm:flex">
            <a href={PAGES.youtube.paths[lang]} className="transition-colors hover:text-foreground">
              {t("platform.youtube")}
            </a>
            <a href={PAGES.tiktok.paths[lang]} className="transition-colors hover:text-foreground">
              {t("platform.tiktok")}
            </a>
            <a href="#how" className="transition-colors hover:text-foreground">{t("nav.how")}</a>
            <a href="#faq" className="transition-colors hover:text-foreground">{t("nav.faq")}</a>
          </nav>
            <a href="#how" className="transition-colors hover:text-foreground">{t("nav.how")}</a>
            <a href="#faq" className="transition-colors hover:text-foreground">{t("nav.faq")}</a>
          </nav>

          <button
            onClick={toggleLang}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-semibold text-foreground transition-colors hover:border-primary/50"
            aria-label="Switch language"
          >
            <Languages className="h-4 w-4" />
            {t("lang.toggle")}
          </button>

          <button
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:border-primary/50"
            aria-label={t("theme.toggle")}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
