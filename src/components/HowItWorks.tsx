import { ClipboardCopy, MousePointerClick, DownloadCloud } from "lucide-react";

const STEPS = [
  {
    icon: ClipboardCopy,
    title: "Copy the link",
    text: "Open the video on YouTube, Instagram, or TikTok and copy its share URL.",
  },
  {
    icon: MousePointerClick,
    title: "Paste & search",
    text: "Paste the link into the box above and hit Download to fetch all formats.",
  },
  {
    icon: DownloadCloud,
    title: "Pick & save",
    text: "Choose your preferred quality — MP4 or MP3 — and download it instantly.",
  },
];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-20">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          How to download a video
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Three simple steps. No software to install, works on any device.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-3">
        {STEPS.map((step, i) => (
          <div
            key={step.title}
            className="relative rounded-2xl border border-border bg-card p-6 text-center shadow-soft transition-transform hover:-translate-y-1"
          >
            <span className="absolute right-4 top-4 text-5xl font-extrabold text-secondary">
              {i + 1}
            </span>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
              <step.icon className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-foreground">{step.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
