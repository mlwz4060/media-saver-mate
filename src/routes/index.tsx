import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { Downloader } from "@/components/Downloader";
import { HowItWorks } from "@/components/HowItWorks";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GrabVid — Free Online Video Downloader (YouTube, TikTok, Instagram)" },
      {
        name: "description",
        content:
          "Download videos from YouTube, Instagram, TikTok and more in MP4 or MP3. Fast, free, no sign-up. Paste a link and choose your quality.",
      },
      { property: "og:title", content: "GrabVid — Free Online Video Downloader" },
      {
        property: "og:description",
        content: "Paste a video link and download it instantly in HD MP4 or MP3.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <a href="/" className="flex items-center gap-2 font-extrabold text-foreground">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg text-primary-foreground"
            style={{ background: "var(--gradient-primary)" }}
          >
            <Download className="h-4 w-4" />
          </span>
          <span className="text-lg tracking-tight">GrabVid</span>
        </a>
        <nav className="hidden gap-7 text-sm font-medium text-muted-foreground sm:flex">
          <a href="#how" className="transition-colors hover:text-foreground">How it works</a>
          <a href="#downloader" className="transition-colors hover:text-foreground">Download</a>
        </nav>
      </header>

      <main>
        <div id="downloader">
          <Downloader />
        </div>
        <div id="how">
          <HowItWorks />
        </div>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-8 text-center text-xs text-muted-foreground">
          <p>
            GrabVid is a demo interface. Please only download content you own or have rights to,
            and respect each platform's terms of service.
          </p>
          <p className="mt-2">© {new Date().getFullYear()} GrabVid. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
