import { useState } from "react";
import { Link2, Download, Sparkles, ShieldCheck, Zap } from "lucide-react";
import { Spinner } from "@/components/Spinner";
import { FormatResults, type VideoResult } from "@/components/FormatResults";

const PLATFORMS = ["YouTube", "Instagram", "TikTok", "Facebook", "Twitter / X"];

function buildMockResult(url: string): VideoResult {
  return {
    title: "Your video is ready to download",
    thumbnail:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=640&q=70",
    duration: "3:42",
    source: url,
    formats: [
      { id: "1", label: "MP4", quality: "1080p", type: "video", size: "48.2 MB" },
      { id: "2", label: "MP4", quality: "720p", type: "video", size: "27.6 MB" },
      { id: "3", label: "MP4", quality: "480p", type: "video", size: "16.1 MB" },
      { id: "4", label: "MP3", quality: "320kbps", type: "audio", size: "8.4 MB" },
    ],
  };
}

export function Downloader() {
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [result, setResult] = useState<VideoResult | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) return;

    setStatus("loading");
    setResult(null);

    // Simulated extraction. Wire this to a real extraction API when available.
    window.setTimeout(() => {
      const looksValid = /^https?:\/\/.+\..+/.test(trimmed);
      if (!looksValid) {
        setStatus("error");
        return;
      }
      setResult(buildMockResult(trimmed));
      setStatus("done");
    }, 1800);
  };

  return (
    <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <div className="mx-auto max-w-3xl px-5 pb-16 pt-20 text-center sm:pt-28">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-primary shadow-soft animate-fade-in">
          <Sparkles className="h-3.5 w-3.5" />
          Free, fast & unlimited
        </span>

        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl animate-fade-up">
          Download any video <br className="hidden sm:block" />
          <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-primary)" }}>
            in seconds
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg animate-fade-up">
          Paste a link from YouTube, Instagram, TikTok and more. Pick your quality and
          download instantly — no apps, no sign-up.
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
              placeholder="Paste your video link here..."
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
                Processing
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Download
              </>
            )}
          </button>
        </form>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
          {PLATFORMS.map((p) => (
            <span key={p} className="font-medium">{p}</span>
          ))}
        </div>

        <div className="mx-auto mt-6 flex max-w-lg flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><Zap className="h-3.5 w-3.5 text-primary" /> Lightning fast</span>
          <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-primary" /> 100% safe</span>
          <span className="inline-flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5 text-primary" /> No watermark</span>
        </div>

        {status === "error" && (
          <p className="mx-auto mt-8 max-w-md rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive animate-fade-in">
            That doesn't look like a valid link. Please paste a full URL starting with https://
          </p>
        )}

        {status === "loading" && (
          <div className="mx-auto mt-12 flex max-w-md flex-col items-center gap-3 animate-fade-in">
            <Spinner className="h-9 w-9 text-primary" />
            <p className="text-sm font-medium text-muted-foreground">
              Fetching available formats…
            </p>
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
