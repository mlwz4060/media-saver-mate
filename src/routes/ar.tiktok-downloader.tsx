import { createFileRoute } from "@tanstack/react-router";
import { DownloaderPage } from "@/components/DownloaderPage";
import { buildHead } from "@/lib/routes";

export const Route = createFileRoute("/ar/tiktok-downloader")({
  head: () => buildHead("tiktok", "ar"),
  component: () => (
    <DownloaderPage pageKey="tiktok" lang="ar" platform="tiktok" />
  ),
});
