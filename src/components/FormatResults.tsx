import { useState } from "react";
import { Download, Music, Video, Check, Youtube } from "lucide-react";
import { toast } from "sonner";
import { Spinner } from "@/components/Spinner";
import { useI18n } from "@/lib/i18n";
import type { VideoFormat, VideoResult } from "@/lib/platform";

export type { VideoFormat, VideoResult } from "@/lib/platform";

function PlatformPill({ platform }: { platform: VideoResult["platform"] }) {
  const { t } = useI18n();
  const isYt = platform === "youtube";
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold text-primary-foreground"
      style={{
        background: isYt ? "oklch(0.55 0.22 25)" : "oklch(0.45 0.02 260)",
      }}
    >
      {isYt ? <Youtube className="h-3.5 w-3.5" /> : <Music className="h-3.5 w-3.5" />}
      {isYt ? t("platform.youtube") : t("platform.tiktok")}
    </span>
  );
}

function FormatRow({ format }: { format: VideoFormat }) {
  const { t } = useI18n();
  const [state, setState] = useState<"idle" | "preparing" | "ready">("idle");
  const Icon = format.type === "audio" ? Music : Video;
  const highlight = format.badgeKey === "format.nowatermark";

  const handleDownload = () => {
    if (state !== "idle") return;
    setState("preparing");
    toast.message(t("toast.started"));
    window.setTimeout(() => {
      setState("ready");
      toast.success(t("toast.ready"));
    }, 1400);
  };

  return (
    <div
      className={`flex items-center justify-between gap-3 rounded-xl border bg-card px-4 py-3 transition-colors ${
        highlight ? "border-primary/60 ring-1 ring-primary/20" : "border-border hover:border-primary/40"
      }`}
    >
      <div className="flex items-center gap-3 text-start">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-foreground">
            {format.label} <span className="text-primary">{format.quality}</span>
            {format.badgeKey && (
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                  highlight
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                {t(format.badgeKey)}
              </span>
            )}
          </p>
          <p className="text-xs text-muted-foreground">{format.size}</p>
        </div>
      </div>

      <button
        onClick={handleDownload}
        disabled={state !== "idle"}
        className="inline-flex h-9 min-w-[8.5rem] items-center justify-center gap-2 rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-95 disabled:cursor-default disabled:opacity-90"
      >
        {state === "idle" && (<><Download className="h-3.5 w-3.5" /> {t("format.download")}</>)}
        {state === "preparing" && (<><Spinner className="h-3.5 w-3.5" /> {t("format.preparing")}</>)}
        {state === "ready" && (<><Check className="h-3.5 w-3.5" /> {t("format.ready")}</>)}
      </button>
    </div>
  );
}

export function FormatResults({ result }: { result: VideoResult }) {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-card p-5 text-start shadow-soft animate-fade-up sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative overflow-hidden rounded-xl sm:w-40 sm:shrink-0">
          <img
            src={result.thumbnail}
            alt={t("result.ready")}
            className="aspect-video w-full object-cover"
            loading="lazy"
          />
          <span className="absolute bottom-1.5 end-1.5 rounded bg-foreground/80 px-1.5 py-0.5 text-[10px] font-semibold text-background">
            {result.duration}
          </span>
        </div>
        <div className="min-w-0">
          <PlatformPill platform={result.platform} />
          <h3 className="mt-2 text-base font-bold text-foreground">{t("result.ready")}</h3>
          <p className="mt-1 truncate text-xs text-muted-foreground">{result.source}</p>
          <p className="mt-2 text-xs font-medium text-primary">
            {result.formats.length} {t("result.formats")}
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-2.5">
        {result.formats.map((f) => (
          <FormatRow key={f.id} format={f} />
        ))}
      </div>
    </div>
  );
}
