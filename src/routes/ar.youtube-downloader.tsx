import { createFileRoute } from "@tanstack/react-router";
import { DownloaderPage } from "@/components/DownloaderPage";
import { buildHead } from "@/lib/routes";

export const Route = createFileRoute("/ar/youtube-downloader")({
  head: () => buildHead("youtube", "ar"),
  component: () => (
    <DownloaderPage pageKey="youtube" lang="ar" platform="youtube" />
  ),
});
