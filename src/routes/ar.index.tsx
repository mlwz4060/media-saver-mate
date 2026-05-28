import { createFileRoute } from "@tanstack/react-router";
import { DownloaderPage } from "@/components/DownloaderPage";
import { buildHead } from "@/lib/routes";

export const Route = createFileRoute("/ar/")({
  head: () => buildHead("home", "ar"),
  component: () => <DownloaderPage pageKey="home" lang="ar" />,
});
