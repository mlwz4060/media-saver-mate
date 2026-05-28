import { useState } from "react";
import { Link2, Download, Sparkles, ShieldCheck, Zap } from "lucide-react";
import { toast } from "sonner";
import { Spinner } from "@/components/Spinner";
import { FormatResults } from "@/components/FormatResults";
import { useI18n } from "@/lib/i18n";
import {
  buildResult,
  detectPlatform,
  isValidUrl,
  type VideoResult,
} from "@/lib/platform";

export function Downloader({ platform: pagePlatform }: { platform?: "youtube" | "tiktok" } = {}) {
  const { t } = useI18n();
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [errorKey, setErrorKey] = useState("error.invalid");
  const [result, setResult] = useState<VideoResult | null>(null);

  const h1 =
    pagePlatform === "youtube"
      ? t("yt.h1")
      : pagePlatform === "tiktok"
        ? t("tt.h1")
        : t("hero.h1");
  const h1Accent =
    pagePlatform === "youtube"
      ? t("yt.h1.accent")
      : pagePlatform === "tiktok"
        ? t("tt.h1.accent")
        : t("hero.h1.accent");
  const sub =
    pagePlatform === "youtube"
      ? t("yt.sub")
      : pagePlatform === "tiktok"
        ? t("tt.sub")
        : t("hero.sub");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) return;

    if (!isValidUrl(trimmed)) {
      setErrorKey("error.invalid");
      setStatus("error");
      return;
    }

    const platform = detectPlatform(trimmed);
    if (!platform) {
      setErrorKey("error.unsupported");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setResult(null);
    toast.message(
      platform === "youtube" ? t("toast.detected.youtube") : t("toast.detected.tiktok"),
    );

    // Simulated extraction. Wire this to a real extraction API when available.
    window.setTimeout(() => {
      setResult(buildResult(platform, trimmed));
      setStatus("done");
    }, 1600);
  };

  return (
    <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <div className="mx-auto max-w-3xl px-5 pb-16 pt-16 text-center sm:pt-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-primary shadow-soft animate-fade-in">
          <Sparkles className="h-3.5 w-3.5" />
          {t("badge")}
        </span>

        <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl animate-fade-up">
          {t("hero.h1")}{" "}
          <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-primary)" }}>
            {t("hero.h1.accent")}
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg animate-fade-up">
          {t("hero.sub")}
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-10 flex w-full max-w-2xl flex-col gap-3 rounded-2xl border border-border bg-card p-3 shadow-glow sm:flex-row sm:items-center"
        >
          <div className="flex flex-1 items-center gap-3 rounded-xl bg-secondary px-4">
            <Link2 className="h-5 w-5 shrink-0 text-muted-foreground" />
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder={t("input.placeholder")}
              className="h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground sm:text-base"
              aria-label="Video URL"
            />
          </div>
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-70 sm:text-base"
            style={{ background: "var(--gradient-primary)" }}
          >
            {status === "loading" ? (
              <>
                <Spinner className="h-4 w-4" />
                {t("btn.processing")}
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                {t("btn.download")}
              </>
            )}
          </button>
        </form>

        <div className="mx-auto mt-6 flex max-w-lg flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><Zap className="h-3.5 w-3.5 text-primary" /> {t("feature.fast")}</span>
          <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-primary" /> {t("feature.safe")}</span>
          <span className="inline-flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5 text-primary" /> {t("feature.nowatermark")}</span>
        </div>

        {status === "error" && (
          <p className="mx-auto mt-8 max-w-md rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive animate-fade-in">
            {t(errorKey)}
          </p>
        )}

        {status === "loading" && (
          <div className="mx-auto mt-12 flex max-w-md flex-col items-center gap-3 animate-fade-in">
            <Spinner className="h-9 w-9 text-primary" />
            <p className="text-sm font-medium text-muted-foreground">{t("loading")}</p>
          </div>
        )}

        {status === "done" && result && (
          <div className="mt-12">
            <FormatResults result={result} />
          </div>
        )}
      </div>
    </section>
  );
}
