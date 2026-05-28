import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { BASE_URL, PAGES, type PageKey } from "@/lib/routes";

interface SitemapEntry {
  key: PageKey;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { key: "home", changefreq: "weekly", priority: "1.0" },
          { key: "youtube", changefreq: "weekly", priority: "0.9" },
          { key: "tiktok", changefreq: "weekly", priority: "0.9" },
        ];

        // Emit one <url> per language version, each declaring all
        // hreflang alternates so Google serves the right language.
        const langs: Array<"en" | "ar"> = ["en", "ar"];
        const urls: string[] = [];

        for (const entry of entries) {
          const def = PAGES[entry.key];
          for (const lang of langs) {
            const alternates = [
              `    <xhtml:link rel="alternate" hreflang="en" href="${BASE_URL}${def.paths.en}" />`,
              `    <xhtml:link rel="alternate" hreflang="ar" href="${BASE_URL}${def.paths.ar}" />`,
              `    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE_URL}${def.paths.en}" />`,
            ];
            urls.push(
              [
                `  <url>`,
                `    <loc>${BASE_URL}${def.paths[lang]}</loc>`,
                ...alternates,
                entry.changefreq ? `    <changefreq>${entry.changefreq}</changefreq>` : null,
                entry.priority ? `    <priority>${entry.priority}</priority>` : null,
                `  </url>`,
              ]
                .filter(Boolean)
                .join("\n"),
            );
          }
        }

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
