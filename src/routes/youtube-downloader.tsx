import { createFileRoute } from "@tanstack/react-router";
import { DownloaderPage } from "@/components/DownloaderPage";
import { buildHead } from "@/lib/routes";

export const Route = createFileRoute("/youtube-downloader")({
  head: () => buildHead("youtube", "en"),
  component: () => (
    <DownloaderPage pageKey="youtube" lang="en" platform="youtube" />
  ),
});
