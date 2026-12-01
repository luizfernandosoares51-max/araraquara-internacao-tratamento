import { createFileRoute } from "@tanstack/react-router";
import { RegionalServicePageView } from "@/components/regional-service-page";
import { regionalServiceHead } from "@/lib/regional-services";

export const Route = createFileRoute("/clinica-recuperacao-feminina-taquaritinga")({
  staticData: { sitemap: true },
  head: () => regionalServiceHead("taquaritinga", "women"),
  component: () => <RegionalServicePageView slug="taquaritinga" service="women" />,
});
