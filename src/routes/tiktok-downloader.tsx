import { createFileRoute } from "@tanstack/react-router";
import { DownloaderPage } from "@/components/DownloaderPage";
import { buildHead } from "@/lib/routes";

export const Route = createFileRoute("/tiktok-downloader")({
  head: () => buildHead("tiktok", "en"),
  component: () => (
    <DownloaderPage pageKey="tiktok" lang="en" platform="tiktok" />
  ),
});
