import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { FAQ } from "@/lib/faq";

function FaqRow({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-border bg-card shadow-soft">
      <button
        onClick={() => setOpen((p) => !p)}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-start"
        aria-expanded={open}
      >
        <h3 className="text-sm font-bold text-foreground sm:text-base">{q}</h3>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-primary transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground animate-fade-in">
          {a}
        </p>
      )}
    </div>
  );
}

export function Faq() {
  const { t, lang } = useI18n();
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-20">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {t("faq.h2")}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">{t("faq.sub")}</p>
      </div>

      <div className="mt-10 space-y-3">
        {FAQ[lang].map((item) => (
          <FaqRow key={item.q} q={item.q} a={item.a} />
        ))}
      </div>
    </section>
  );
}
