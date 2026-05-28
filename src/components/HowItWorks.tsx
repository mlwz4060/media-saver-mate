import { ClipboardCopy, MousePointerClick, DownloadCloud } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const STEPS = [
  { icon: ClipboardCopy, titleKey: "how.s1.title", textKey: "how.s1.text" },
  { icon: MousePointerClick, titleKey: "how.s2.title", textKey: "how.s2.text" },
  { icon: DownloadCloud, titleKey: "how.s3.title", textKey: "how.s3.text" },
];

export function HowItWorks() {
  const { t } = useI18n();
  return (
    <section className="mx-auto max-w-5xl px-5 py-20">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {t("how.h2")}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">{t("how.sub")}</p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-3">
        {STEPS.map((step, i) => (
          <div
            key={step.titleKey}
            className="relative rounded-2xl border border-border bg-card p-6 text-center shadow-soft transition-transform hover:-translate-y-1"
          >
            <span className="absolute end-4 top-4 text-5xl font-extrabold text-secondary">
              {i + 1}
            </span>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
              <step.icon className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-foreground">{t(step.titleKey)}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{t(step.textKey)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
