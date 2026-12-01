import { createFileRoute } from "@tanstack/react-router";
import { RegionalServicePageView } from "@/components/regional-service-page";
import { regionalServiceHead } from "@/lib/regional-services";

export const Route = createFileRoute("/clinica-recuperacao-feminina-ibitinga")({
  staticData: { sitemap: true },
  head: () => regionalServiceHead("ibitinga", "women"),
  component: () => <RegionalServicePageView slug="ibitinga" service="women" />,
});
