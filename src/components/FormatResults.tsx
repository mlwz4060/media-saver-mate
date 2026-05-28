import { useState } from "react";
import { Download, Music, Video, Check } from "lucide-react";
import { Spinner } from "@/components/Spinner";

export interface VideoFormat {
  id: string;
  label: string;
  quality: string;
  type: "video" | "audio";
  size: string;
}

export interface VideoResult {
  title: string;
  thumbnail: string;
  duration: string;
  source: string;
  formats: VideoFormat[];
}

function FormatRow({ format }: { format: VideoFormat }) {
  const [state, setState] = useState<"idle" | "preparing" | "ready">("idle");
  const Icon = format.type === "audio" ? Music : Video;

  const handleDownload = () => {
    if (state !== "idle") return;
    setState("preparing");
    window.setTimeout(() => setState("ready"), 1400);
  };

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 transition-colors hover:border-primary/40">
      <div className="flex items-center gap-3 text-left">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-semibold text-foreground">
            {format.label} <span className="text-primary">{format.quality}</span>
          </p>
          <p className="text-xs text-muted-foreground">{format.size}</p>
        </div>
      </div>

      <button
        onClick={handleDownload}
        disabled={state !== "idle"}
        className="inline-flex h-9 min-w-[8.5rem] items-center justify-center gap-2 rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-95 disabled:cursor-default disabled:opacity-90"
      >
        {state === "idle" && (<><Download className="h-3.5 w-3.5" /> Download Now</>)}
        {state === "preparing" && (<><Spinner className="h-3.5 w-3.5" /> Preparing</>)}
        {state === "ready" && (<><Check className="h-3.5 w-3.5" /> Ready</>)}
      </button>
    </div>
  );
}

export function FormatResults({ result }: { result: VideoResult }) {
  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-card p-5 text-left shadow-soft animate-fade-up sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative overflow-hidden rounded-xl sm:w-40 sm:shrink-0">
          <img
            src={result.thumbnail}
            alt={result.title}
            className="aspect-video w-full object-cover"
            loading="lazy"
          />
          <span className="absolute bottom-1.5 right-1.5 rounded bg-foreground/80 px-1.5 py-0.5 text-[10px] font-semibold text-background">
            {result.duration}
          </span>
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-bold text-foreground">{result.title}</h3>
          <p className="mt-1 truncate text-xs text-muted-foreground">{result.source}</p>
          <p className="mt-2 text-xs font-medium text-primary">
            {result.formats.length} formats available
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
