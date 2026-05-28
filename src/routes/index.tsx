import { createFileRoute } from "@tanstack/react-router";
import { DownloaderPage } from "@/components/DownloaderPage";
import { buildHead } from "@/lib/routes";

export const Route = createFileRoute("/")({
  head: () => buildHead("home", "en"),
  component: () => <DownloaderPage pageKey="home" lang="en" />,
});
